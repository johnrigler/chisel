#!/usr/bin/env python3
"""Read-only-to-Git, no-publication rehearsal in disposable chisel_2022 checkout."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

BASE = 'd00425b476126ce019805686af84e76f81ab393d'
PINS = {
 '.github/workflows/pages.yml': 'e44ab216a9be5d4e41afa790fec43609d96e72a7',
 '.github/workflows/archive-indexes.yml': 'f042743aaab89752fb21ad707bfd14aa986148a9',
 '.github/workflows/refresh-weekly.yml': '646c656caec5f2bb285f9e2c21fbd081db5b1df2',
 'archive_core.py': 'ee263f0f135433f4771a25ec5cb4bc581e99b6ab',
 'archive_layout.py': '9d82d71a44558938ef5104ac2e6d85736a053d52',
 'refresh_v2_custody.py': '74460c843068545c2fabd711f61e68478c552f25',
 'core/tools/archive_v2_pages.py': '8bd18468e99c72c2844f1f304a4229e99ddad6dc',
 'core/tools/archive_weekly.py': 'c4f71a8e5573631bea216072a12ae4bb537a1858',
}
ALLOWED = re.compile(rb'data/(?:index/portal\.index\.json|weekly\.manifest\.json|index/custody/(?:manifest|[0-9a-f]{2})\.json|index/weekly/[0-9]{4}-W[0-9]{2}/[a-z0-9_-]+-[0-9]{4}-[0-9a-f]{16}\.json)')
TX = re.compile(rb'bsv/([0-9]+)/([0-9]+)/([a-f0-9]{64})\.(json|tx|meta\.json)')
ENV = dict(PATH='/usr/bin:/bin', LC_ALL='C.UTF-8', GIT_ALLOW_PROTOCOL='file',
           GIT_NO_LAZY_FETCH='1', GIT_OPTIONAL_LOCKS='0', GIT_CONFIG_NOSYSTEM='1',
           GIT_CONFIG_GLOBAL='/dev/null', GIT_TERMINAL_PROMPT='0', PYTHONNOUSERSITE='1')


def need(ok):
    if not ok:
        raise ValueError('proof contract failed')


def cmd(root, *args, timeout=60, env=None):
    return subprocess.run(args, cwd=root, env={**ENV, **(env or {})}, check=True,
                          stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=timeout).stdout


def blob(data):
    return hashlib.sha1(f'blob {len(data)}\0'.encode() + data).hexdigest()


def section(text, name):
    selected, = [part for part in text.split('      - name: ') if part.startswith(name + '\n')]
    found = selected.split('        run: |\n', 1)[1]
    lines = []
    for line in found.splitlines():
        if not line.startswith('          '):
            break
        lines.append(line[10:])
    need(lines)
    return '\n'.join(lines) + '\n'


def gate(scratch, source):
    listing = scratch / 'gate'
    listing.mkdir()
    archive = listing / 'archive'
    cmd(listing, 'git', 'init', '-q', str(archive))
    out = listing / 'outputs'
    marker = archive / 'archive-layout.json'
    for scenario in ('absent', 'valid', 'malformed', 'symlink'):
        if marker.exists() or marker.is_symlink():
            marker.unlink()
        if scenario == 'symlink':
            marker.symlink_to('missing')
        elif scenario == 'valid':
            marker.write_text('{"schema":"chisel-archive-layout-v2","pathBase":"root"}')
        elif scenario == 'malformed':
            marker.write_text('{}')
        cmd(archive, 'git', 'add', '-A')
        cmd(archive, 'git', '-c', 'user.name=Proof', '-c', 'user.email=proof@example.invalid',
            'commit', '-q', '--allow-empty', '-m', 'Gate fixture')
        out.write_bytes(b'')
        try:
            cmd(listing, 'bash', '-c', source, env={'GITHUB_OUTPUT': str(out)})
        except subprocess.CalledProcessError:
            need(scenario in ('malformed', 'symlink'))
        else:
            need(scenario in ('absent', 'valid'))
            need(out.read_text().strip() == ('mode=v1' if scenario == 'absent' else 'mode=v2'))


def proof(root, rev, scratch, approved_objects=()):
    need(re.fullmatch(r'[0-9a-f]{40}', rev) and root.name == 'chisel_2022')
    need(root.is_dir() and not (root / '.git').is_symlink() and (root / '.git').is_dir())
    alt = root / '.git/objects/info/alternates'
    need(not alt.is_symlink())
    actual = alt.read_text().splitlines() if alt.exists() else []
    approved = sorted(str(p.resolve(strict=True)) for p in approved_objects)
    need(len(approved) <= 2 and len(set(approved)) == len(approved) and sorted(actual) == approved)
    for name in approved:
        objects = Path(name)
        nested = objects / 'info/alternates'
        need(objects.is_dir() and root not in objects.parents and not nested.exists() and not nested.is_symlink())
    need(not cmd(root, 'git', 'remote').strip())

    need(shutil.disk_usage(scratch).free >= 512 * 1024**2 and shutil.disk_usage(root).free >= 512 * 1024**2)
    need(cmd(root, 'git', 'rev-list', '--parents', '-n1', 'HEAD').decode().split() == [rev, BASE])
    need(not cmd(root, 'git', 'branch', '--show-current').strip())
    need(not cmd(root, 'git', 'status', '--porcelain=v1', '--untracked-files=all', '--ignored'))
    for name, pin in PINS.items():
        path = root / name
        need(not path.is_symlink() and blob(path.read_bytes()) == pin)
        need(cmd(root, 'git', 'rev-parse', f'HEAD:{name}').decode().strip() == pin)
    portal = 'data/index/portal.index.json'
    old = json.loads(cmd(root,'git','show',f'{BASE}:{portal}'))['transactions']
    rows = json.loads(cmd(root,'git','show',f'{rev}:{portal}'))['transactions']
    def wanted(row):
        txid = row['txid']
        h = row['summary']['blockHeight']
        need(row['coin'] == 'bsv' and type(h) is int and h > 0)
        need(re.fullmatch(r'[a-f0-9]{64}', txid))
        need(type(row['summary']['blockTime']) is int and row['summary']['blockTime'] > 0)
        return f'bsv/{h//1000}/{h}/{txid}.json'
    samples = {r['txid']: wanted(r) for r in old}
    need(len(rows) == len(old) == len(samples) == 4)
    old_times = {r['txid']: r['summary']['blockTime'] for r in old}
    for r in rows:
        need(wanted(r) == r['rawPath'] == samples[r['txid']])
        need(r['summary']['blockTime'] == old_times[r['txid']])
    found_samples = set()
    count = 0
    entries = cmd(root, 'git', 'ls-tree', '-rz', 'HEAD', timeout=120).split(b'\0')
    for raw in entries:
        if not raw:
            continue
        meta, path = raw.split(b'\t', 1)
        mode, kind, oid = meta.split()
        need(mode in (b'100644', b'100755') and kind == b'blob')
        need(not path.startswith((b'evm/', b'ecash/', b'data/transactions/')))
        if path.startswith(b'bsv/'):
            tx = TX.fullmatch(path)
            need(tx and int(tx[1]) == int(tx[2]) // 1000)
            count += 1
        if path.startswith(b'bsv/') and path.decode() in samples.values():
            found_samples.add(path.decode())
            p = root / path.decode()
            need(not p.is_symlink() and p.stat().st_size <= 32 * 1024**2 and blob(p.read_bytes()) == oid.decode())
    need(count == 243775 and found_samples == set(samples.values()))
    gate(scratch, section((root / '.github/workflows/refresh-weekly.yml').read_text(),
                          'Hand off root-layout weekly catalog ownership'))
    (scratch / 'vendored').symlink_to(root)
    (scratch / 'archive').symlink_to(root)
    pages = (root / '.github/workflows/pages.yml').read_text()
    env = {'PINNED':rev, 'ARCHIVE':'johnrigler/chisel_2022', 'EXPECTED_REVISION':rev}
    cmd(scratch,'bash','-c',section(pages,'Require exact committed V2 core manifest pin'),
        env={'LAYOUT_CONTRACT':'v2','ARCHIVE_CONTRACT_REV':rev})
    cmd(scratch,'bash','-c', section(pages,'Verify and render same-repository V2 snapshot'),timeout=600,env=env)
    checks = section(pages,'Verify website layout').replace('${{ steps.source.outputs.layout }}', 'v2')
    cmd(scratch,'bash','-c',checks,timeout=60,env=env)
    for txid, path in samples.items():
        dest = TX.fullmatch(path.encode())
        need(dest and dest[3].decode() == txid)
        bucket, height = (dest[i].decode() for i in (1,2))
        shard = scratch / f'site/data/index/archive-v2/bsv/{bucket}/{height}.json'
        need(json.loads(shard.read_text())[txid] & (1 if dest[4] == b'tx' else 2))
    source = section((root / '.github/workflows/archive-indexes.yml').read_text(),
                     'Refresh V2 derived indexes only')
    body = source.split('git add -- ',1)[0]
    cmd(root,'bash','-c',body,timeout=600,env={'EXPECTED':rev})

    def delta():
        changes = cmd(root,'git','status','--porcelain=v1','-z','--untracked-files=all','--ignored')
        hashes = {}
        for row in changes.split(b'\0'):
            if not row:
                continue
            need(row[:3] in (b' M ',b'?? ') and ALLOWED.fullmatch(row[3:]))
            path = root / os.fsdecode(row[3:])
            need(not path.is_symlink())
            hashes[row] = hashlib.sha256(path.read_bytes()).hexdigest()
        return hashes
    first = delta()
    cmd(root,'bash','-c',body.replace('test -z "$(git status --porcelain)"\n','',1),
        timeout=600,env={'EXPECTED':rev})
    need(first == delta())
    weekly = json.loads((root/'data/weekly.manifest.json').read_text())
    custody = json.loads((root/'data/index/custody/manifest.json').read_text())
    need(weekly['records'] == 4 and custody['files'] == count)
    return {'phase':'offline-rehearsal-passed','revision':rev,'bsvFiles':count,
            'curatedRows':4,'pagesSamples':4,'changedDerivedFiles':len(first),
            'writerIdempotent':True,'legacyGatePassed':True,'published':False}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo',type=Path,required=True)
    p.add_argument('--rev',required=True)
    p.add_argument('--approved-object-dir',type=Path,action='append',default=[],
                   help='Explicit verified public or generated-only object directory; never sealed carry')

    a=p.parse_args()
    try:
        root=a.repo.resolve(strict=True)
        with tempfile.TemporaryDirectory(prefix='bsv-proof-',dir=root.parent) as d:
            result=proof(root,a.rev,Path(d),a.approved_object_dir)
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError):
        print('{"phase":"offline-rehearsal-blocked","published":false}')
        return 1
    print(json.dumps(result,sort_keys=True))
    return 0


if __name__=='__main__':
    raise SystemExit(main())
