const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const D = __dirname, b64 = f => fs.readFileSync(path.join(D, 'fonts', f)).toString('base64');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  await p.setContent(`<style>@font-face{font-family:Hind;font-weight:700;src:url(data:font/woff2;base64,${b64('hind-devanagari-700-normal.woff2')})}</style><canvas id="c" width="720" height="1280"></canvas><div style="font:700 20px Hind">अ</div>`);
  await p.evaluate(async () => { await document.fonts.load('700 40px Hind', 'अ'); });
  await p.addScriptTag({ path: path.join(D, 'scene.js') });
  const png = await p.evaluate(() => {
    const out = document.createElement('canvas'); out.width = out.height = 1080; const o = out.getContext('2d');
    // draw on the 720x1280 canvas, then crop a square
    sky(3, 'ember'); halo(360, 560, 150, 3, '#ffd27a', 1.2);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 130px Hind'; c.fillStyle = '#3a140c'; c.fillText('कथा', 360, 575);
    c.font = '700 54px Hind'; c.fillStyle = '#ffe2a8'; c.fillText('संस्कार', 360, 860);
    o.drawImage(document.getElementById('c'), 0, 280, 720, 720, 0, 0, 1080, 1080);
    return out.toDataURL('image/png').split(',')[1];
  });
  fs.writeFileSync(process.argv[2], Buffer.from(png, 'base64')); await b.close();
})();
