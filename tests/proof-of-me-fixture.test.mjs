import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const fixture = JSON.parse(await readFile(new URL('../examples/proof-of-me-v1.unsigned.json', import.meta.url), 'utf8'));
function canonical(value) {
    if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
    if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + canonical(value[key])).join(',') + '}';
    return JSON.stringify(value);
}
function keysAreSafe(value) {
    if (!value || typeof value !== 'object') return true;
    return Object.entries(value).every(([key, child]) => !['execute', 'script', 'command', 'url', 'code'].includes(key) && keysAreSafe(child));
}

test('unsigned fixture is the expected bilingual Web 2.8 descriptor', () => {
    const d = fixture.descriptor;
    assert.equal(fixture.status, 'unsigned-draft');
    assert.equal(d.schema, 'chisel-proof-of-me');
    assert.equal(d.version, 1);
    assert.equal(d.category, 'Web 2.8');
    assert.deepEqual(d.labels, { en: 'Proof of Me', zh: '自我证明', glyph: '证' });
    assert.deepEqual(d.presentation, { defaultMode: 'glyph+english', preferences: 'local' });
});

test('source and include/exclude identities are explicit and exact', () => {
    const d = fixture.descriptor;
    assert.equal(d.source.service, 'proofofwork.me');
    assert.deepEqual(d.source.protocols, ['pwb1', 'pwm1']);
    assert.equal(d.selection.identity, 'bitcoin:livenet:txid:vout');
    for (const list of [d.selection.include, d.selection.exclude]) {
        assert.equal(new Set(list).size, list.length);
        assert.ok(list.every(value => /^bitcoin:livenet:[0-9a-f]{64}:[0-9]+$/.test(value)));
    }
    assert.equal(d.visualDepth.min, 0);
    assert.equal(d.visualDepth.max, 3);
});

function matchesIdentity(identity, selection) {
    if (!/^bitcoin:livenet:[0-9a-f]{64}:[0-9]+$/.test(identity)) return false;
    if (selection.exclude.includes(identity)) return false;
    return selection.include.length === 0 || selection.include.includes(identity);
}

test('include/exclude uses exact ledger, network, txid and output identity', () => {
    const selection = fixture.descriptor.selection;
    const txid = '0e2f7c5103fb641e68a2d6f25782aa88fad04eeec5df6a3ce4f1389ff6f115aa';
    assert.equal(matchesIdentity(`bitcoin:livenet:${txid}:2`, selection), true);
    assert.equal(matchesIdentity(`bitcoin:livenet:${txid}:1`, selection), false);
    assert.equal(matchesIdentity(`bitcoin:livenet:${txid}:0`, selection), false);
    assert.equal(matchesIdentity(`bitcoin:testnet:${txid}:2`, selection), false);
    assert.equal(matchesIdentity(`bitcoin:livenet:${txid.slice(0, 63)}0:2`, selection), false);
});

test('CT1 locator digest and UTF-8 byte length match canonical descriptor', () => {
    const payload = canonical(fixture.descriptor);
    const bytes = Buffer.from(payload, 'utf8');
    const digest = createHash('sha256').update(bytes).digest('hex');
    assert.equal(bytes.length, fixture.anchor.byteLength);
    assert.equal(digest, fixture.anchor.digest);
    assert.equal(fixture.anchor.opReturn, 'CT1|+|H|' + digest);
    assert.equal(Buffer.byteLength(fixture.anchor.opReturn, 'ascii'), 72);
});

test('unsigned fixture grants no trust and contains no executable fields', () => {
    assert.equal(fixture.descriptor.trust.signature, null);
    assert.equal(fixture.descriptor.trust.provenance, null);
    assert.deepEqual(fixture.descriptor.actions.allowed, ['read-record', 'render-preview']);
    assert.equal(fixture.descriptor.actions.confirmation, 'required');
    assert.equal(fixture.signing, false);
    assert.equal(fixture.spending, false);
    assert.equal(fixture.broadcast, false);
    assert.equal(keysAreSafe(fixture), true);
});
