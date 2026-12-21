import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const source = async path => readFile(new URL('../' + path, import.meta.url), 'utf8');

test('one canonical release value is shared by Chisel pages', async () => {
  const release = await source('js/chisel.version.js');
  const main = await source('index.html');
  const app = await source('js/app.js');
  const qr = await source('qrScan.html');

  const title = { textContent: '', getAttribute: () => 'QR WIF Loader' };
  const context = {
    window: {},
    document: { getElementById: () => null, querySelector: selector => selector === 'title[data-chisel-release-title]' ? title : null }
  };
  vm.runInNewContext(release, context, { filename: 'js/chisel.version.js' });
  const version = context.window.CHISEL_RELEASE.version;
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.equal(title.textContent, 'Chisel ' + version + ' QR WIF Loader');

  assert.match(app, /const APP_VERSION = window\.CHISEL_RELEASE && window\.CHISEL_RELEASE\.version;/);
  assert.doesNotMatch(app, /const APP_VERSION\s*=\s*["']\d/);
  assert.match(main, /<script src="js\/chisel\.version\.js\?rev=[^"]+"><\/script>/);
  assert.match(qr, /<script src="js\/chisel\.version\.js\?rev=[^"]+"><\/script>/);
  assert.match(qr, /<title data-chisel-release-title="QR WIF Loader">/);
  assert.ok(main.indexOf('js/chisel.version.js?rev=') < main.indexOf('js/app.js?rev='), 'load release before app');
  assert.ok(qr.indexOf('js/chisel.version.js?rev=') < qr.indexOf('vendor/html5-qrcode.min.js'), 'load release before QR runtime');
  assert.match(main, /<script src="js\/app\.js\?rev=[^"]+"[^>]*><\/script>/);
});

test('project header links directly to its GitHub Pages account home, without state', async () => {
  const release = await source('js/chisel.version.js');
  const main = await source('index.html');
  assert.match(main, /id="headerParentLink"[^>]*referrerpolicy="no-referrer" hidden>←<\/a>/);
  assert.match(main, /#headerParentLink\[hidden\]\s*\{\s*display:none !important;\s*\}/);
  const visit = href => {
    const link = { hidden: true, href: '' };
    Object.defineProperty(link, 'setAttribute', {value(name, value) { this[name] = value; }});
    vm.runInNewContext(release, {
      URL,
      window: { location: { href } },
      document: {
        getElementById: id => id === 'headerParentLink' ? link : null,
        querySelector: () => null
      }
    });
    return link;
  };
  for (const href of [
    'https://johnrigler.github.io/chisel/',
    'https://johnrigler.github.io/chisel',
    'https://johnrigler.github.io/chisel/index.html?mode=portal#record',
    'https://johnrigler.github.io/chisel_2026/#mvc/123/abc',
    'https://johnrigler.github.io/chisel/tools/decoder/index.html',
    'https://johnrigler.github.io/repo.html/'
  ]) {
    assert.deepEqual(visit(href), { hidden: false, href: 'https://johnrigler.github.io/' });
  }
  for (const href of [
    'https://johnrigler.github.io/chisel/?from=mogwai',
    'https://johnrigler.github.io/chisel/?mode=send&from=mogwai#opreturn=test',
    'https://example.org/chisel/?from=mogwai&return=https://example.net/'
  ]) {
    assert.deepEqual(visit(href), {hidden: false, href: 'https://johnrigler.github.io/mogwai/app/',
      title: 'Back to Mogwai Home', 'aria-label': 'Back to Mogwai Home'});
  }
  assert.deepEqual(visit('https://another-owner.github.io/project/'), {
    hidden: false, href: 'https://another-owner.github.io/'
  });
  for (const href of [
    'https://johnrigler.github.io/',
    'https://johnrigler.github.io/index.html?mode=portal',
    'https://johnrigler.github.io/about.html',
    'https://rigler.org/chisel/',
    'https://ipfs.io/ipfs/bafy-example/chisel/',
    'http://127.0.0.1:1132/chisel/',
    'https://johnrigler.github.io.example.net/chisel/'
  ]) {
    assert.deepEqual(visit(href), { hidden: true, href: '' });
  }
});
