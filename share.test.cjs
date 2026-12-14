// Browser regression test; development-only Playwright, no runtime dependency.
// Optional: BROWSER=chromium|firefox|webkit, CHROMIUM_SHIM=module path,
// LEAFLET_JS=local 1.9.4 file, FULL_MATRIX=1 for other engines.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {chromium, firefox, webkit, devices} = require('playwright');

const canonical = 'https://chronophobian.github.io/LostInLondon/';
const pixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a3ZkAAAAASUVORK5CYII=', 'base64');
const engine = process.env.BROWSER || 'chromium';
const full = engine === 'chromium' || process.env.FULL_MATRIX === '1';

async function main() {
  const leaf = process.env.LEAFLET_JS ? fs.readFileSync(process.env.LEAFLET_JS) : null;
  const server = http.createServer((req, res) => {
    const raw = new URL(req.url, 'http://localhost').pathname;
    const relative = raw === '/LostInLondon/' ? 'index.html' : raw.replace(/^\/LostInLondon\//, '');
    const file = path.resolve(__dirname, relative);
    if (relative.split('/').some(part => part.startsWith('.')) || !file.startsWith(__dirname + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404).end();
      return;
    }
    const type = {'.css':'text/css', '.js':'text/javascript', '.html':'text/html', '.svg':'image/svg+xml', '.png':'image/png'};
    res.setHeader('Content-Type', type[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  }).listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const options = {};
  if (engine === 'chromium' && process.env.CHROMIUM_SHIM) {
    const shim = require(process.env.CHROMIUM_SHIM);
    options.executablePath = await shim.executablePath();
    options.args = shim.args.filter(arg => arg !== '--single-process');
  }
  let browser;
  let games = 0;
  let rounds = 0;
  try {
    browser = await {chromium, firefox, webkit}[engine].launch(options);
    const mobileProfile = engine === 'webkit' ? devices['iPhone 13'] : engine === 'chromium' ? devices['Pixel 7'] : {viewport:{width:390,height:844},hasTouch:true};
    for (const [profile, opts] of [['desktop',{viewport:{width:1366,height:768}}],['phone',mobileProfile],['narrow',{...mobileProfile,viewport:{width:320,height:650}}]]) {
      const ctx = await browser.newContext(opts);
      await ctx.route('**/*', async route => {
        const u = route.request().url();
        if (u.startsWith(origin)) return route.continue();
        if (u === 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js') {
          return leaf ? route.fulfill({body:leaf,contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}}) : route.continue();
        }
        if (route.request().resourceType() === 'image') return route.fulfill({body:pixel,contentType:'image/png'});
        return route.abort();
      });
      await ctx.addInitScript(() => {
        window.shareTest = {native:[], copies:[], action:'accept', supported:true, failCopy:false};
        const hook = window.shareTest;
        Object.defineProperty(navigator, 'share', {configurable:true,value: async data => {
          hook.native.push(structuredClone(data));
          if (hook.action === 'abort') throw new DOMException('cancelled or no target', 'AbortError');
          if (hook.action === 'fail') throw new DOMException('target failed', 'DataError');
        }});
        Object.defineProperty(navigator, 'canShare', {configurable:true,value:() => hook.supported});
        Object.defineProperty(navigator, 'clipboard', {configurable:true,value:{writeText:async data => {
          hook.copies.push(data);
          if (hook.failCopy) throw new DOMException('denied', 'NotAllowedError');
        }}});
      });
      const page = await ctx.newPage();
      const uncaught = [];
      page.on('pageerror', err => uncaught.push(err.message));
      let visit = 0;
      const go = () => page.goto(origin + '/LostInLondon/?audit=' + (++visit) + '#fragment');
      const hook = () => page.evaluate(() => window.shareTest);
      const change = patch => page.evaluate(patch => Object.assign(window.shareTest, patch), patch);
      const click = id => page.locator('#' + id).click();
      const visible = id => page.locator('#' + id).isVisible();
      async function assertFits(ids) {
        for (const id of ids) {
          const rect = await page.locator('#' + id).boundingBox();
          assert(rect && rect.x >= -1 && rect.y >= -1 && rect.x+rect.width <= opts.viewport.width+1 && rect.y+rect.height <= opts.viewport.height+1, `${profile}/${id}: ${JSON.stringify(rect)}`);
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      }
      async function manual(expected) {
        const dialog = page.locator('#share-copy-dialog');
        await dialog.waitFor();
        assert.equal(await page.locator('#share-copy-text').inputValue(), expected);
        assert.deepEqual(await page.locator('#share-copy-text').evaluate(el => [document.activeElement === el, el.selectionStart, el.selectionEnd]), [true,0,expected.length]);
        await assertFits(['share-copy-dialog','share-copy-text','copy-share-text']);
      }
      await go();
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), canonical);
      for (const [attr, value] of [['og:url',canonical],['og:image',canonical+'share-card.png'],['twitter:image',canonical+'share-card.png'],['twitter:card','summary_large_image']]) {
        assert.equal(await page.locator(`meta[${attr.startsWith('og:')?'property':'name'}="${attr}"]`).getAttribute('content'),value);
      }
      assert.deepEqual(await page.evaluate(async () => {
        const img = new Image();
        img.src = 'share-card.png';
        await img.decode();
        return [img.naturalWidth,img.naturalHeight];
      }),[1200,630]);
      await click('header-share');
      assert.deepEqual((await hook()).native,[{url:canonical}]);
      await change({supported:false});
      await click('header-share');
      assert.equal((await hook()).copies.at(-1),canonical);
      await change({failCopy:true});
      await click('header-share');
      await manual(canonical);
      await page.getByRole('button',{name:'Close',exact:true}).click();
      await page.locator('#share-copy-dialog').waitFor({state:'hidden'});
      assert.equal(await page.evaluate(() => document.activeElement.id), 'header-share');

      const modes = ['place','both'];
      const tiers = ['explorer','adventurer','expert'];
      const matrix = modes.flatMap(mode=>tiers.flatMap(tier=>[5,10].map(count=>({mode,tier,count}))));
      const cases = full ? matrix.filter((_,i)=>i%3===['desktop','phone','narrow'].indexOf(profile))
        : [matrix[profile==='desktop'?0:profile==='phone'?7:11]];
      for (const {mode,tier,count} of cases) {
        await go();
        await page.locator(`[data-type="${mode}"]`).click();
        await page.locator(`[data-difficulty="${tier}"]`).click();
        await page.locator(`[data-rounds="${count}"]`).click();
        await click('start-game');
        let sum = 0;
        for (let i=0;i<count;i++) {
          await page.waitForFunction(() => {
            const img = document.querySelector('#location-photo');
            return !img.hidden && img.complete && img.naturalWidth > 0 && !document.querySelector('#game').classList.contains('hidden');
          });
          await page.locator('#map').scrollIntoViewIfNeeded();
          await page.locator('#map').click({position:{x:80,y:35}});
          await click('submit-guess');
          sum += Number((await page.locator('#result-points').textContent()).replace(/[^0-9]/g,''));
          await click('next-round');
          rounds++;
        }
        games++;
        const fmt = n => n.toLocaleString('en-GB');
        const maximum = count*(mode==='both'?10000:5000);
        assert.equal(await page.locator('#final-points').textContent(),fmt(sum));
        assert.equal(await page.locator('#final-max').textContent(),'/ '+fmt(maximum)+' PTS');
        const result = `I scored ${fmt(sum)} / ${fmt(maximum)} in Lost in London (${mode==='both'?'Where + When':'Where'} · ${tier[0].toUpperCase()+tier.slice(1)}). Can you beat me?\n${canonical}`;
        await assertFits(['play-again','share-result','copy-score']);
        await click('share-result');
        assert.deepEqual((await hook()).native,[{text:result}]);
        assert.deepEqual((await hook()).copies,[]);
        await change({action:'abort'});
        await click('share-result');
        assert.equal(await visible('share-copy-dialog'),false);
        assert.deepEqual((await hook()).copies,[]);
        await click('copy-score');
        assert.equal((await hook()).copies.at(-1),result);
        await change({action:'fail',copies:[]});
        await click('share-result');
        await manual(result);
        assert.deepEqual((await hook()).copies,[]); // no write on the consumed click
        await change({failCopy:true});
        await click('copy-share-text');
        await manual(result);
        assert.equal((await hook()).copies.at(-1),result);
        await change({failCopy:false});
        await click('copy-share-text');
        await page.locator('#share-copy-dialog').waitFor({state:'hidden'});
        assert.equal((await hook()).copies.at(-1),result);
        assert.equal(await page.evaluate(() => document.activeElement.id), 'share-result');
        await change({supported:false});
        await click('share-result');
        assert.equal((await hook()).copies.at(-1),result);
        await page.evaluate(() => { delete navigator.share; });
        await change({failCopy:true});
        await click('share-result');
        await manual(result);
        await page.keyboard.press('Escape');
        await page.locator('#share-copy-dialog').waitFor({state:'hidden'});
        await page.evaluate(() => { document.querySelector('#share-copy-dialog').showModal = undefined; });
        const prompt = page.waitForEvent('dialog').then(async event => {
          assert.equal(event.type(),'prompt');
          assert.equal(event.defaultValue(),result);
          await event.dismiss();
        });
        await Promise.all([prompt,click('copy-score')]);
        if (engine==='chromium' && profile==='desktop' && games===1) {
          await ctx.grantPermissions(['clipboard-read','clipboard-write']);
          await page.evaluate(() => { delete navigator.clipboard; });
          await click('copy-score');
          assert.equal(await page.evaluate(() => navigator.clipboard.readText()),result);
          await click('header-share');
          assert.equal(await page.evaluate(() => navigator.clipboard.readText()),canonical);
          await ctx.clearPermissions();
          console.log('PASS Chromium: real clipboard write/read for score and game link');
        }
        await click('play-again');
        assert.equal(await visible('start-game'),true);
        console.log(`PASS ${engine} ${profile} ${mode}/${tier}/${count}`);
      }
      assert.deepEqual(uncaught,[]);
      await ctx.close();
    }
    console.log(`PASS ${engine}: ${games} games / ${rounds} rounds; mocked share/clipboard, manual selection, preview asset and layout.`);
  } finally {
    await browser?.close();
    server.close();
  }
}
main().catch(error=>{ console.error(error); process.exitCode=1; });
