import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const M = require('../js/chisel.mcdougall.js');

test('Base57 and Base58 round-trip text and binary modes by decoded byte length', () => {
    for (const alphabet of [57, 58]) {
        for (const [mode, value, expected, length] of [
            ['literal', 'Proof of Me', 'Proof of Me', 11],
            ['ascii', 'Proof of Me', 'Proof of Me', 11],
            ['utf8', '自我证明', '自我证明', 12],
            ['utf8', '证', '证', 3],
            ['hex', '00ff10', '00ff10', 3],
            ['binary', '0000000011111111', '0000000011111111', 2],
            ['binary', '000000000000000000000001', '000000000000000000000001', 3]
        ]) {
            const decoded = M.decode(M.encode(value, { alphabet, mode }));
            assert.equal(decoded.alphabet, alphabet);
            assert.equal(decoded.value, expected);
            assert.equal(decoded.byteLength, length);
        }
        const raw = new Uint8Array([0, 0, 1, 127, 128, 255]);
        assert.deepEqual(M.decode(M.encode(raw, { alphabet, mode: 'binary' })).payload, raw);
    }
});

test('empty payloads and leading zero bytes are preserved', () => {
    for (const alphabet of [57, 58]) {
        const decoded = M.decode(M.encode('', { alphabet, mode: 'utf8' }));
        assert.equal(decoded.value, '');
        assert.equal(decoded.byteLength, 0);
        const raw = new Uint8Array([0, 0, 1, 127]);
        const chars = M.ALPHABETS[alphabet === 57 ? 0 : 1];
        assert.deepEqual(M.baseDecode(M.baseEncode(raw, chars), chars), raw);
    }
});

test('dictionary references preserve exact txid and canonical fields', () => {
    const ref = { ledger: 'bitcoin', txid: 'ab'.repeat(32), vout: 2, dictionaryVersion: 1, termId: 7 };
    for (const alphabet of [57, 58]) assert.deepEqual(M.decode(M.encode(ref, { alphabet, mode: 'dictionary' })).value, ref);
    assert.throws(() => M.encode({ ...ref, txid: 'AB'.repeat(32) }, { mode: 'dictionary' }));
});

test('picture mode retains metadata and verifies SHA-256 digest', async () => {
    const data = new Uint8Array([0, 1, 2, 255]);
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
    const picture = { mime: 1, width: 2, height: 3, digest, data };
    const decoded = M.decode(M.encode(picture, { alphabet: 57, mode: 'picture' }));
    assert.equal(decoded.value.mime, 1);
    assert.equal(decoded.value.width, 2);
    assert.equal(decoded.value.height, 3);
    assert.deepEqual(decoded.value.data, data);
    assert.equal(await M.verifyPictureDigest(decoded.value), true);
    decoded.value.data[0] ^= 1;
    assert.equal(await M.verifyPictureDigest(decoded.value), false);
});

test('rejects malformed inputs and invalid mode data', () => {
    assert.throws(() => M.encode('自我证明', { mode: 'ascii' }));
    assert.throws(() => M.encode('abc', { mode: 'hex' }));
    assert.throws(() => M.encode('010', { mode: 'binary' }));
    assert.throws(() => M.decode('58:0'));
    assert.throws(() => M.decode('57:0'));
    assert.throws(() => M.decode(M.encode('ok', { mode: 'utf8' }) + '1'));
    const malformedUtf8 = new Uint8Array([0x4d, 0x44, 1, 1, 2, 0, 0, 0, 1, 0xff]);
    assert.throws(() => M.decode('58:' + M.baseEncode(malformedUtf8, M.ALPHABETS[1])));
});
