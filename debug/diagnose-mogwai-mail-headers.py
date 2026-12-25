#!/usr/bin/env python3
"""Read-only diagnostic for owner-only mail helper preparation; no mail or secrets."""
import json,os,pwd,shutil,stat,sys,runpy
from pathlib import Path
X=runpy.run_path(str(Path(__file__).with_name('prepare-mogwai-mail-headers.py')),run_name='diagnostic')
results={}
def check(label, f):
    try:
        value=f();results[label]=value if value is not None else True
    except FileNotFoundError:results[label]='missing'
    except PermissionError:results[label]='permission-denied'
    except OSError as e:results[label]=f'os-error-{e.errno}'
    except (ValueError,TypeError,ImportError,AttributeError,RuntimeError,KeyError) as e:
        permitted={'unsafe-directory','invalid-directory-mode','unsafe-file','file-changed','pinned-source-unavailable','pinned-blob-mismatch'}
        results[label]=str(e) if str(e) in permitted else type(e).__name__
uid=os.getuid();account=pwd.getpwuid(uid);home=Path(account.pw_dir)
results.update({'nonroot':uid!=0,'expectedJohn':account.pw_name=='john','homeMatches':home==Path.home(),'homeCanonical':home.resolve()==home,'python':'.'.join(map(str,sys.version_info[:3]))})
if account.pw_name!='john' or uid==0:
 print(json.dumps(results,sort_keys=True));raise SystemExit(0)
for label,rel,mode,optional in [('home','',None,False),('config','.config',None,False),('private','.config/fileproxy',0o700,False),('local','.local',None,True),('bin','.local/bin',None,True),('lib','.local/lib',None,True),('modules','.local/lib/mogwai-native-ssh',0o700,True)]:
    check(label,lambda rel=rel,mode=mode,optional=optional:X['directory'](home/rel,mode,optional))
results['doveadmPresent']=bool(shutil.which('doveadm',path='/usr/bin:/usr/sbin:/bin:/sbin'));results['pythonPresent']=os.access('/usr/bin/python3',os.X_OK)
fp=home/'mnt/fileProxy';sys.path.insert(0,str(fp))
def roots_check():
 from fileproxy.core import load_config,roots_from
 from fileproxy.server import chisel
 roots=[Path(root).resolve() for root in (*roots_from(load_config()).values(),*chisel.ALLOWED_SOURCE_ROOTS)]
 return {key: not any(r==d or r in d.parents or d in r.parents for r in roots) for key,d in [('private',(home/'.config/fileproxy').resolve()),('helper',(home/'.local/bin/mogwai-native-ssh').resolve()),('library',(home/'.local/lib/mogwai-native-ssh').resolve())]}
check('privateRootsDisjoint',roots_check)
for path,(expected,size,rel,mode) in X['FILES'].items():
    if rel is not None:
        def inspect(rel=rel,mode=mode,expected=expected,path=path):
            data=X['private_file'](home/rel,mode,absent_ok=True)
            if data is None:return 'absent'
            oid=X['blob'](data)
            return 'exact' if oid==expected else 'known-prior' if path=='termux/rigler_inbox.py' and oid==X['PREVIOUS_INBOX'] else 'unrecognized'
        check('file:'+Path(rel).name,inspect)
    # Public pinned helper files only; never retrieve mail.
    check('pin:'+Path(path).name,lambda path=path,expected=expected,size=size:len(X['download'](path,expected,size))==size)
# Credential metadata only. No token bytes are accessed for the diagnostic.
for name in ('mogwai-share-token','mogwai-mail-token'):
    def token_meta(name=name):
        f=home/'.config/fileproxy'/name;s=f.lstat();return {'regular':stat.S_ISREG(s.st_mode),'owner':s.st_uid==uid,'mode600':stat.S_IMODE(s.st_mode)==0o600,'oneLink':s.st_nlink==1,'boundedSize':32<=s.st_size<=129}
    check(name+'Metadata',token_meta)
print(json.dumps(results,sort_keys=True))
