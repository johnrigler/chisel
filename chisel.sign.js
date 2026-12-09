/* Shared private-key boundary: no network calls, chain-independent scalar, native output encoding. */
(function (root) {
  "use strict";
  const ORDER = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n;
  const ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

  function validate(input) {
    const hex = String(input || "").trim().replace(/^0x/i, "").toLowerCase();
    if (!/^[0-9a-f]{64}$/.test(hex) || BigInt("0x" + hex) === 0n || BigInt("0x" + hex) >= ORDER) {
      throw new Error("Expected a valid 32-byte private key.");
    }
    return hex;
  }

  function decodeWif(input, doubleSha256) {
    const value = String(input || "").trim();
    if (!/^[1-9A-HJ-NP-Za-km-z]{50,53}$/.test(value)) throw new Error("Invalid WIF format.");
    let n = 0n;
    for (const c of value) n = n * 58n + BigInt(ALPHABET.indexOf(c));
    let hex = n.toString(16);
    if (hex.length % 2) hex = "0" + hex;
    hex = "00".repeat((value.match(/^1+/) || [""])[0].length) + hex;
    if (hex.length !== 74 && hex.length !== 76) throw new Error("Invalid WIF payload length.");
    const payload = hex.slice(0, -8);
    const compressed = payload.length === 68;
    if (compressed && payload.slice(66) !== "01") throw new Error("Invalid compressed WIF flag.");
    const result = { version: parseInt(payload.slice(0, 2), 16), compressed: compressed,
      privateKeyHex: validate(payload.slice(2, 66)) };
    const hash = doubleSha256 || (root.CHISEL && root.CHISEL.doubleSha256Hex);
    if (typeof hash !== "function") throw new Error("Missing local checksum backend.");
    function verify(digest) {
      if (String(digest).replace(/^0x/i, "").toLowerCase().slice(0, 8) !== hex.slice(-8)) {
        throw new Error("Invalid WIF checksum.");
      }
      return result;
    }
    const digest = hash(payload);
    return digest && typeof digest.then === "function" ? digest.then(verify) : verify(digest);
  }

  function decode(input, doubleSha256) {
    const value = String(input || "").trim();
    if (/^(?:0x)?[0-9a-f]{64}$/i.test(value)) {
      return { version: null, compressed: true, privateKeyHex: validate(value) };
    }
    return decodeWif(value, doubleSha256);
  }

  async function toWif(privateKeyHex, coin, compressed) {
    const key = validate(privateKeyHex);
    const prefix = coin && (Number.isInteger(coin.WIF_PREFIX) ? coin.WIF_PREFIX :
      Array.isArray(coin.WIF_PREFIXES) ? coin.WIF_PREFIXES[0] : undefined);
    if (!Number.isInteger(prefix) || prefix < 0 || prefix > 255) throw new Error("Unknown WIF network.");
    const C = root.CHISEL;
    const bytes = new Uint8Array(compressed === false ? 33 : 34);
    bytes[0] = prefix;
    bytes.set(C.hexToUint8Array(key), 1);
    if (compressed !== false) bytes[33] = 1;
    return C.base58CheckEncode(bytes);
  }

  async function accountFromKey(input, coin) {
    const decoded = await decode(input);
    const wif = await toWif(decoded.privateKeyHex, coin, decoded.compressed);
    return { wif: wif, account: await coin.wifToAccount(wif) };
  }

  function toPublicKey(privateKeyHex, compressed) {
    return root.CHISEL.privateKeyHexToPublicKeyHex(validate(privateKeyHex), compressed !== false);
  }

  const api = Object.freeze({ validate, decode, decodeWif, toWif, accountFromKey, toPublicKey });
  root.CHISEL_KEYS = api;
  if (root.CHISEL) root.CHISEL.keys = api;
})(typeof window !== "undefined" ? window : globalThis);

(function () {
  // Standalone EVM pages use only the shared key boundary above.
  if (typeof window === "undefined" || !window.CHISEL) return;
  //
  // Constants
  //
  const CURVE_NAME = "secp256k1";
  const SIGHASH_ALL_HEX = "01000000";
  const BASE58_ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  const MAINNET_WIF_PREFIX = 128;
  const TESTNET_WIF_PREFIX = 239;

  const ELLIPTIC = window.elliptic;

  if (!window.CHISEL) {
    throw new Error("CHISEL must be loaded before chisel.sign.js.");
  }

  if (!ELLIPTIC || !ELLIPTIC.ec) {
    throw new Error("elliptic dependency is required.");
  }


  CHISEL.hexToBytes = function hexToBytes(hex) {
    const normalized = hex.trim().replace(/^0x/i, "").replace(/\s+/g, "").toLowerCase();

    if (normalized.length % 2 !== 0) {
      throw new Error("Invalid hex length.");
    }

    const bytes = [];

    for (let i = 0; i < normalized.length; i += 2) {
      bytes.push(parseInt(normalized.slice(i, i + 2), 16));
    }

    return bytes;
  };

  CHISEL.bytesToHex = function bytesToHex(bytes) {
    return Array.from(bytes, function mapByte(byte) {
      return byte.toString(16).padStart(2, "0");
    }).join("");
  };

  CHISEL.normalizeHex = function normalizeHex(hex) {
    return hex.trim().replace(/^0x/i, "").replace(/\s+/g, "").toLowerCase();
  };

  CHISEL.byteHex = function byteHex(number) {
    return number.toString(16).padStart(2, "0");
  };

  CHISEL.uint16LEHex = function uint16LEHex(number) {
    const byte1 = number & 255;
    const byte2 = (number >>> 8) & 255;

    return CHISEL.byteHex(byte1) + CHISEL.byteHex(byte2);
  };

  CHISEL.uint32LEHex = function uint32LEHex(number) {
    const byte1 = number & 255;
    const byte2 = (number >>> 8) & 255;
    const byte3 = (number >>> 16) & 255;
    const byte4 = (number >>> 24) & 255;

    return CHISEL.byteHex(byte1) + CHISEL.byteHex(byte2) + CHISEL.byteHex(byte3) + CHISEL.byteHex(byte4);
  };

  CHISEL.varInt = function varInt(number) {
    if (number < 253) {
      return CHISEL.byteHex(number);
    }

    if (number <= 65535) {
      return "fd" + CHISEL.uint16LEHex(number);
    }

    if (number <= 4294967295) {
      return "fe" + CHISEL.uint32LEHex(number);
    }

    throw new Error("varInt too large.");
  };

  CHISEL.hexToUint8Array = function hexToUint8Array(hex) {
    return new Uint8Array(CHISEL.hexToBytes(hex));
  };

  CHISEL.concatBytes = function concatBytes() {
    const arrays = Array.from(arguments);
    const TOTAL_LENGTH = arrays.reduce(function reduceTotal(total, array) {
      return total + array.length;
    }, 0);

    const merged = new Uint8Array(TOTAL_LENGTH);
    let offset = 0;

    arrays.forEach(function appendArray(array) {
      merged.set(array, offset);
      offset += array.length;
    });

    return merged;
  };

  CHISEL.sha256Hex = async function sha256Hex(hex) {
    const bytes = new Uint8Array(CHISEL.hexToBytes(hex));
    const hashBuffer = await crypto.subtle.digest("SHA-256", bytes);

    return CHISEL.bytesToHex(new Uint8Array(hashBuffer));
  };

  CHISEL.ripemd160Bytes = function ripemd160Bytes(bytes) {
    const ZL = [
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
      7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8,
      3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12,
      1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2,
      4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13
    ];
    const ZR = [
      5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12,
      6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2,
      15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13,
      8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14,
      12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11
    ];
    const SL = [
      11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8,
      7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12,
      11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5,
      11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12,
      9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6
    ];
    const SR = [
      8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6,
      9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11,
      9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5,
      15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8,
      8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11
    ];

    function rotl(value, bits) {
      return ((value << bits) | (value >>> (32 - bits))) >>> 0;
    }

    function f(round, x, y, z) {
      if (round <= 15) {
        return (x ^ y ^ z) >>> 0;
      }
      if (round <= 31) {
        return ((x & y) | (~x & z)) >>> 0;
      }
      if (round <= 47) {
        return ((x | ~y) ^ z) >>> 0;
      }
      if (round <= 63) {
        return ((x & z) | (y & ~z)) >>> 0;
      }
      return (x ^ (y | ~z)) >>> 0;
    }

    function kl(round) {
      if (round <= 15) {
        return 0x00000000;
      }
      if (round <= 31) {
        return 0x5a827999;
      }
      if (round <= 47) {
        return 0x6ed9eba1;
      }
      if (round <= 63) {
        return 0x8f1bbcdc;
      }
      return 0xa953fd4e;
    }

    function kr(round) {
      if (round <= 15) {
        return 0x50a28be6;
      }
      if (round <= 31) {
        return 0x5c4dd124;
      }
      if (round <= 47) {
        return 0x6d703ef3;
      }
      if (round <= 63) {
        return 0x7a6d76e9;
      }
      return 0x00000000;
    }

    const message = Array.from(bytes);
    const bitLength = message.length * 8;
    message.push(0x80);

    while ((message.length % 64) !== 56) {
      message.push(0);
    }

    for (let i = 0; i < 8; i++) {
      message.push((bitLength / Math.pow(2, 8 * i)) & 255);
    }

    let h0 = 0x67452301;
    let h1 = 0xefcdab89;
    let h2 = 0x98badcfe;
    let h3 = 0x10325476;
    let h4 = 0xc3d2e1f0;

    for (let offset = 0; offset < message.length; offset += 64) {
      const words = new Array(16);

      for (let i = 0; i < 16; i++) {
        const j = offset + (i * 4);
        words[i] = (message[j] | (message[j + 1] << 8) | (message[j + 2] << 16) | (message[j + 3] << 24)) >>> 0;
      }

      let al = h0;
      let bl = h1;
      let cl = h2;
      let dl = h3;
      let el = h4;
      let ar = h0;
      let br = h1;
      let cr = h2;
      let dr = h3;
      let er = h4;

      for (let i = 0; i < 80; i++) {
        const tl = (rotl((((al + f(i, bl, cl, dl)) >>> 0) + words[ZL[i]] + kl(i)) >>> 0, SL[i]) + el) >>> 0;
        al = el;
        el = dl;
        dl = rotl(cl, 10);
        cl = bl;
        bl = tl;

        const rr = 79 - i;
        const tr = (rotl((((ar + f(rr, br, cr, dr)) >>> 0) + words[ZR[i]] + kr(i)) >>> 0, SR[i]) + er) >>> 0;
        ar = er;
        er = dr;
        dr = rotl(cr, 10);
        cr = br;
        br = tr;
      }

      const t = (h1 + cl + dr) >>> 0;
      h1 = (h2 + dl + er) >>> 0;
      h2 = (h3 + el + ar) >>> 0;
      h3 = (h4 + al + br) >>> 0;
      h4 = (h0 + bl + cr) >>> 0;
      h0 = t;
    }

    const result = [];

    [h0, h1, h2, h3, h4].forEach(function appendWord(word) {
      result.push(word & 255);
      result.push((word >>> 8) & 255);
      result.push((word >>> 16) & 255);
      result.push((word >>> 24) & 255);
    });

    return new Uint8Array(result);
  };

  CHISEL.ripemd160Hex = function ripemd160Hex(hex) {
    return CHISEL.bytesToHex(CHISEL.ripemd160Bytes(CHISEL.hexToUint8Array(hex)));
  };

  CHISEL.hash160Hex = async function hash160Hex(hex) {
    const sha = await CHISEL.sha256Hex(hex);

    return CHISEL.ripemd160Hex(sha);
  };

  CHISEL.doubleSha256Hex = async function doubleSha256Hex(hex) {
    const first = await CHISEL.sha256Hex(hex);

    return CHISEL.sha256Hex(first);
  };

  CHISEL.base58ToBytes = function base58ToBytes(value) {
    const normalized = value.trim();

    if (!normalized) {
      throw new Error("Base58 value is required.");
    }

    let bytes = [0];

    for (const character of normalized) {
      const characterIndex = BASE58_ALPHABET.indexOf(character);

      if (characterIndex === -1) {
        throw new Error("Invalid Base58 character.");
      }

      let carry = characterIndex;

      for (let i = bytes.length - 1; i >= 0; i--) {
        const current = bytes[i] * 58 + carry;
        bytes[i] = current & 255;
        carry = current >> 8;
      }

      while (carry > 0) {
        bytes.unshift(carry & 255);
        carry >>= 8;
      }
    }

    let leadingZeroCount = 0;

    for (const character of normalized) {
      if (character === "1") {
        leadingZeroCount++;
      } else {
        break;
      }
    }

    if (leadingZeroCount > 0) {
      bytes = new Array(leadingZeroCount).fill(0).concat(bytes);
    }

    return new Uint8Array(bytes);
  };

  CHISEL.bytesToBase58 = function bytesToBase58(bytes) {
    if (!bytes.length) {
      return "";
    }

    let digits = [0];

    for (const byte of bytes) {
      let carry = byte;

      for (let i = digits.length - 1; i >= 0; i--) {
        const current = digits[i] * 256 + carry;
        digits[i] = current % 58;
        carry = Math.floor(current / 58);
      }

      while (carry > 0) {
        digits.unshift(carry % 58);
        carry = Math.floor(carry / 58);
      }
    }

    let output = "";

    for (const byte of bytes) {
      if (byte === 0) {
        output += "1";
      } else {
        break;
      }
    }

    output += digits.map(function mapDigit(digit) {
      return BASE58_ALPHABET[digit];
    }).join("");

    return output;
  };

  CHISEL.base58CheckDecode = async function base58CheckDecode(value) {
    const bytes = CHISEL.base58ToBytes(value);

    if (bytes.length < 5) {
      throw new Error("Invalid Base58Check payload.");
    }

    const payload = bytes.slice(0, bytes.length - 4);
    const checksum = bytes.slice(bytes.length - 4);
    const payloadHex = CHISEL.bytesToHex(payload);
    const expectedChecksumHex = (await CHISEL.doubleSha256Hex(payloadHex)).slice(0, 8);
    const checksumHex = CHISEL.bytesToHex(checksum);

    if (checksumHex !== expectedChecksumHex) {
      throw new Error("Invalid Base58Check checksum.");
    }

    return payload;
  };

  CHISEL.base58CheckEncode = async function base58CheckEncode(payloadBytes) {
    const payloadHex = CHISEL.bytesToHex(payloadBytes);
    const checksumHex = (await CHISEL.doubleSha256Hex(payloadHex)).slice(0, 8);
    const checksumBytes = CHISEL.hexToUint8Array(checksumHex);
    const full = CHISEL.concatBytes(payloadBytes, checksumBytes);

    return CHISEL.bytesToBase58(full);
  };

  CHISEL.wifToPrivateKey = async function wifToPrivateKey(wif) {
    return CHISEL.keys.decodeWif(wif);
  };

  CHISEL.privateKeyHexToPublicKeyHex = function privateKeyHexToPublicKeyHex(privateKeyHex, compressed) {
    const ec = new ELLIPTIC.ec(CURVE_NAME);
    const keyPair = ec.keyFromPrivate(CHISEL.normalizeHex(privateKeyHex));

    return keyPair.getPublic(Boolean(compressed), "hex");
  };

  CHISEL.parseRawTransaction = function parseRawTransaction(rawTxHex) {
    const parsed = CHISEL.parseRawTransactionDetailed(rawTxHex);
    if (parsed.segwit) throw new Error("This signer supports legacy P2PKH inputs, not witness inputs.");
    return { version: parsed.versionHex, vinCount: parsed.vinCount, outputsAndLock: parsed.outputsAndLock,
      vins: parsed.vin.map(function input(vin) { return { txidLE: vin.txidLE, vout: CHISEL.uint32LEHex(vin.vout), seq: vin.sequence, scriptSig: "" }; }) };
  };

  CHISEL.buildP2pkhLockScript = async function buildP2pkhLockScript(privateKeyHex, compressed) {
    const publicKeyHex = CHISEL.privateKeyHexToPublicKeyHex(privateKeyHex, compressed);
    const publicKeyHashHex = await CHISEL.hash160Hex(publicKeyHex);

    return "76a914" + publicKeyHashHex + "88ac";
  };

  CHISEL.signRawTransaction = async function signRawTransaction(rawTxHex, signingInputs) {
    const ec = new ELLIPTIC.ec(CURVE_NAME);
    const parsed = CHISEL.parseRawTransaction(rawTxHex);

    if (signingInputs.length !== parsed.vins.length) {
      throw new Error("Signing input count must match input count.");
    }

    for (let i = 0; i < parsed.vins.length; i++) {
      const signingInput = typeof signingInputs[i] === "string"
        ? {
            privateKeyHex: signingInputs[i],
            compressed: true
          }
        : signingInputs[i];

      const privateKeyHex = CHISEL.normalizeHex(signingInput.privateKeyHex);
      const compressed = Boolean(signingInput.compressed);
      const keyPair = ec.keyFromPrivate(privateKeyHex);
      const publicKeyHex = keyPair.getPublic(compressed, "hex");
      const lockScriptHex = await CHISEL.buildP2pkhLockScript(privateKeyHex, compressed);

      let preimage = parsed.version + CHISEL.varInt(parsed.vins.length);

      parsed.vins.forEach(function appendInput(vin, index) {
        preimage += vin.txidLE + vin.vout;

        if (index === i) {
          preimage += CHISEL.varInt(lockScriptHex.length / 2) + lockScriptHex;
        } else {
          preimage += "00";
        }

        preimage += vin.seq;
      });

      preimage += parsed.outputsAndLock + SIGHASH_ALL_HEX;

      const digestHex = await CHISEL.doubleSha256Hex(preimage);
      const signature = keyPair.sign(digestHex, { canonical: true });
      const derSignatureHex = signature.toDER("hex") + "01";

      parsed.vins[i].scriptSig =
        CHISEL.varInt(derSignatureHex.length / 2) +
        derSignatureHex +
        CHISEL.varInt(publicKeyHex.length / 2) +
        publicKeyHex;
    }

    let finalHex = parsed.version + CHISEL.varInt(parsed.vins.length);

    parsed.vins.forEach(function appendSignedInput(vin) {
      finalHex += vin.txidLE + vin.vout;
      finalHex += CHISEL.varInt(vin.scriptSig.length / 2) + vin.scriptSig;
      finalHex += vin.seq;
    });

    finalHex += parsed.outputsAndLock;

    return finalHex.toLowerCase();
  };

  CHISEL.prototype.signRawTransaction = async function signRawTransaction(rawTxHex, signingInputs) {
    return CHISEL.signRawTransaction(rawTxHex, signingInputs);
  };
})();
