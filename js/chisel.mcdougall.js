(function (root) {
    'use strict';

    const ALPHABETS = Object.freeze({
        0: '23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz',
        1: '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
    });
    const MAGIC = [0x4d, 0x44];
    const VERSION = 1;
    const MODES = Object.freeze({
        literal: 0,
        ascii: 1,
        utf8: 2,
        hex: 3,
        binary: 4,
        dictionary: 5,
        picture: 6
    });
    const MAX_BYTES = 16 * 1024 * 1024;
    const encoder = new TextEncoder();
    const decoder = new TextDecoder('utf-8', { fatal: true });

    function bytes(value) {
        if (value instanceof Uint8Array) return value;
        if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
        if (value instanceof ArrayBuffer) return new Uint8Array(value);
        throw new TypeError('Expected bytes');
    }

    function concat(parts) {
        const size = parts.reduce((n, part) => n + part.length, 0);
        const out = new Uint8Array(size);
        let offset = 0;
        for (const part of parts) {
            out.set(part, offset);
            offset += part.length;
        }
        return out;
    }

    function uint32(value) {
        if (!Number.isInteger(value) || value < 0 || value > 0xffffffff) throw new RangeError('Invalid uint32');
        return new Uint8Array([(value >>> 24) & 255, (value >>> 16) & 255, (value >>> 8) & 255, value & 255]);
    }

    function readUint32(data, offset) {
        return data[offset] * 0x1000000 + (data[offset + 1] << 16) + (data[offset + 2] << 8) + data[offset + 3];
    }

    function baseEncode(input, alphabet) {
        const data = bytes(input);
        let zeros = 0;
        while (zeros < data.length && data[zeros] === 0) zeros++;
        let value = 0n;
        for (const byte of data) value = (value << 8n) | BigInt(byte);
        const base = BigInt(alphabet.length);
        let out = '';
        while (value > 0n) {
            out = alphabet[Number(value % base)] + out;
            value /= base;
        }
        const marker = alphabet === ALPHABETS[0] ? '~' : alphabet[0];
        return marker.repeat(zeros) + out;
    }

    function baseDecode(text, alphabet) {
        if (typeof text !== 'string' || !text.length) throw new TypeError('Empty transport');
        const indexes = new Map(Array.from(alphabet, (ch, i) => [ch, BigInt(i)]));
        let value = 0n;
        for (const ch of text) {
            if (!indexes.has(ch)) {
                if (alphabet === ALPHABETS[0] && ch === '~') break;
                throw new Error('Invalid transport character');
            }
            value = value * BigInt(alphabet.length) + indexes.get(ch);
        }
        const marker = alphabet === ALPHABETS[0] ? '~' : alphabet[0];
        let zeros = 0;
        while (zeros < text.length && text[zeros] === marker) zeros++;
        const body = text.slice(zeros);
        value = 0n;
        for (const ch of body) {
            if (!indexes.has(ch)) throw new Error('Invalid transport character');
            value = value * BigInt(alphabet.length) + indexes.get(ch);
        }
        const tail = [];
        while (value > 0n) {
            tail.push(Number(value & 255n));
            value >>= 8n;
        }
        tail.reverse();
        const out = new Uint8Array(zeros + tail.length);
        out.set(tail, zeros);
        if (baseEncode(out, alphabet) !== text) throw new Error('Noncanonical transport');
        return out;
    }

    function toPayload(mode, value) {
        if (mode === MODES.literal || mode === MODES.utf8) return encoder.encode(String(value));
        if (mode === MODES.ascii) {
            const text = String(value);
            for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) > 0x7f) throw new Error('ASCII mode rejects non-ASCII');
            return encoder.encode(text);
        }
        if (mode === MODES.hex) {
            const text = String(value).replace(/\s+/g, '').toLowerCase();
            if (!/^(?:[0-9a-f]{2})*$/.test(text)) throw new Error('Hex mode requires complete byte pairs');
            return Uint8Array.from(text.match(/../g) || [], pair => parseInt(pair, 16));
        }
        if (mode === MODES.binary) {
            if (value instanceof Uint8Array || value instanceof ArrayBuffer || ArrayBuffer.isView(value)) return bytes(value).slice();
            const text = String(value).replace(/\s+/g, '');
            if (!/^(?:[01]{8})*$/.test(text)) throw new Error('Binary mode requires complete octets');
            const out = new Uint8Array(text.length / 8);
            for (let i = 0; i < out.length; i++) out[i] = parseInt(text.slice(i * 8, i * 8 + 8), 2);
            return out;
        }
        if (mode === MODES.dictionary) {
            const ref = typeof value === 'string' ? JSON.parse(value) : value;
            if (!ref || typeof ref !== 'object' || !/^[a-z0-9_-]{1,24}$/.test(ref.ledger || '') ||
                !/^[0-9a-f]{64}$/.test(ref.txid || '') || !Number.isInteger(ref.vout) || ref.vout < 0 ||
                !Number.isInteger(ref.dictionaryVersion) || ref.dictionaryVersion < 1 ||
                !Number.isInteger(ref.termId) || ref.termId < 0) throw new Error('Invalid dictionary reference');
            return encoder.encode(JSON.stringify({
                ledger: ref.ledger, txid: ref.txid, vout: ref.vout,
                dictionaryVersion: ref.dictionaryVersion, termId: ref.termId
            }));
        }
        if (mode === MODES.picture) {
            const p = value || {};
            const data = bytes(p.data);
            if (!Number.isInteger(p.mime) || p.mime < 1 || p.mime > 255 ||
                !Number.isInteger(p.width) || p.width < 1 || p.width > 8192 ||
                !Number.isInteger(p.height) || p.height < 1 || p.height > 8192 ||
                !(p.digest instanceof Uint8Array) || p.digest.length !== 32) throw new Error('Invalid picture metadata');
            const head = new Uint8Array(37);
            head[0] = p.mime;
            head[1] = p.width >>> 8; head[2] = p.width & 255;
            head[3] = p.height >>> 8; head[4] = p.height & 255;
            head.set(p.digest, 5);
            return concat([head, data]);
        }
        throw new Error('Unknown mode');
    }

    function fromPayload(mode, payload) {
        if (mode === MODES.literal || mode === MODES.utf8 || mode === MODES.ascii) {
            const text = decoder.decode(payload);
            if (mode === MODES.ascii && /[^\x00-\x7f]/.test(text)) throw new Error('Invalid ASCII payload');
            return text;
        }
        if (mode === MODES.hex) return Array.from(payload, b => b.toString(16).padStart(2, '0')).join('');
        if (mode === MODES.binary) return Array.from(payload, b => b.toString(2).padStart(8, '0')).join('');
        if (mode === MODES.dictionary) {
            const text = decoder.decode(payload);
            const ref = JSON.parse(text);
            const canonical = JSON.stringify({
                ledger: ref.ledger, txid: ref.txid, vout: ref.vout,
                dictionaryVersion: ref.dictionaryVersion, termId: ref.termId
            });
            if (canonical !== text || !/^[a-z0-9_-]{1,24}$/.test(ref.ledger || '') ||
                !/^[0-9a-f]{64}$/.test(ref.txid || '') || !Number.isInteger(ref.vout) || ref.vout < 0 ||
                !Number.isInteger(ref.dictionaryVersion) || ref.dictionaryVersion < 1 ||
                !Number.isInteger(ref.termId) || ref.termId < 0) throw new Error('Invalid dictionary payload');
            return ref;
        }
        if (mode === MODES.picture) {
            if (payload.length < 37) throw new Error('Truncated picture payload');
            const width = (payload[1] << 8) | payload[2];
            const height = (payload[3] << 8) | payload[4];
            if (!payload[0] || width < 1 || height < 1 || width > 8192 || height > 8192) throw new Error('Invalid picture dimensions or MIME code');
            return { mime: payload[0], width, height, digest: payload.slice(5, 37), data: payload.slice(37) };
        }
        throw new Error('Unknown mode');
    }

    function encode(value, options) {
        const opts = options || {};
        const alphabetId = opts.alphabet === 57 ? 0 : opts.alphabet === 58 || opts.alphabet == null ? 1 : -1;
        const mode = typeof opts.mode === 'string' ? MODES[opts.mode] : opts.mode;
        if (alphabetId < 0 || !Number.isInteger(mode) || mode < 0 || mode > 6) throw new Error('Invalid alphabet or mode');
        const payload = toPayload(mode, value);
        if (payload.length > MAX_BYTES) throw new RangeError('Payload exceeds limit');
        const frame = concat([new Uint8Array(MAGIC.concat([VERSION, alphabetId, mode])), uint32(payload.length), payload]);
        return (alphabetId === 0 ? '57:' : '58:') + baseEncode(frame, ALPHABETS[alphabetId]);
    }

    async function verifyPictureDigest(picture) {
        if (!picture || !(picture.data instanceof Uint8Array) || !(picture.digest instanceof Uint8Array) || picture.digest.length !== 32) throw new TypeError('Invalid picture');
        if (!root.crypto || !root.crypto.subtle) throw new Error('Web Crypto SHA-256 unavailable');
        const actual = new Uint8Array(await root.crypto.subtle.digest('SHA-256', picture.data));
        return actual.every((value, index) => value === picture.digest[index]);
    }

    function decode(text) {
        if (typeof text !== 'string' || text.length > MAX_BYTES * 2 + 3) throw new RangeError('Invalid transport size');
        const alphabetId = text.startsWith('57:') ? 0 : text.startsWith('58:') ? 1 : -1;
        if (alphabetId < 0) throw new Error('Missing alphabet prefix');
        const frame = baseDecode(text.slice(3), ALPHABETS[alphabetId]);
        if (frame.length < 9 || frame[0] !== MAGIC[0] || frame[1] !== MAGIC[1]) throw new Error('Invalid frame magic or truncated header');
        if (frame[2] !== VERSION || frame[3] !== alphabetId || frame[4] > 6) throw new Error('Unsupported version, alphabet or mode');
        const length = readUint32(frame, 5);
        if (length > MAX_BYTES || frame.length !== 9 + length) throw new Error('Frame byte length mismatch');
        const payload = frame.slice(9);
        return {
            version: frame[2], alphabet: alphabetId === 0 ? 57 : 58,
            mode: frame[4], modeName: Object.keys(MODES).find(k => MODES[k] === frame[4]),
            byteLength: length, value: fromPayload(frame[4], payload), payload
        };
    }

    root.McDougall = Object.freeze({
        VERSION, MODES, encode, decode, baseEncode, baseDecode, verifyPictureDigest, ALPHABETS
    });
    if (typeof module !== 'undefined' && module.exports) module.exports = root.McDougall;
}(typeof globalThis !== 'undefined' ? globalThis : this));
