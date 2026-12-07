import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import { falcon512padded as algo } from '@noble/post-quantum/falcon.js';
const p = algo.keygen();
try {
  const msg = new TextEncoder().encode('Falcon build self-test\n你好');
  const s = algo.sign(msg, p.secretKey);
  if (p.publicKey.length !== 897 || p.secretKey.length !== 1281 || s.length !== 666 || !algo.verify(s,msg,p.publicKey) || algo.verify(s,new Uint8Array([1]),p.publicKey)) throw Error('Falcon build self-test failed');
} finally { p.secretKey.fill(0); }
const output = await build({stdin:{contents:"export { falcon512padded } from '@noble/post-quantum/falcon.js';",resolveDir:process.cwd(),sourcefile:'falcon-entry.js'},bundle:true,write:false,platform:'browser',format:'iife',globalName:'ChiselFalcon',target:'es2022',minify:true,legalComments:'inline'});
const bundle = output.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const template = await readFile('index.template.html','utf8');
if (template.split('/*__FALCON_BUNDLE__*/').length!==2) throw Error('Bundle marker missing or duplicated');
const licenses = await Promise.all(['@noble/post-quantum','@noble/hashes','@noble/curves','@noble/ciphers'].map(async name=>`${name}\n${await readFile('node_modules/'+name+'/LICENSE','utf8')}`));
const html = template.replace('/*__FALCON_BUNDLE__*/',()=>bundle).replace('</body>',()=>`<!-- Third-party licenses\n${licenses.join('\n\n').replace(/--/g,'- -')}\n-->\n</body>`);
await writeFile('falcon.html',html);
console.log('Build self-test passed. Created falcon.html (single file, no runtime imports).');
