// usage: node render.js STORY.js preview t1,t2,...   |   node render.js STORY.js video out.mp4
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const D = __dirname;
const b64 = f => fs.readFileSync(path.join(D, 'fonts', f)).toString('base64');
const html = `<!DOCTYPE html><html><head><style>
@font-face{font-family:Hind;font-weight:600;src:url(data:font/woff2;base64,${b64('hind-devanagari-600-normal.woff2')}) format('woff2');unicode-range:U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF;}
@font-face{font-family:Hind;font-weight:700;src:url(data:font/woff2;base64,${b64('hind-devanagari-700-normal.woff2')}) format('woff2');unicode-range:U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF;}
@font-face{font-family:Hind;font-weight:600 700;src:url(data:font/woff2;base64,${b64('hind-latin-700-normal.woff2')}) format('woff2');}
body{margin:0;background:#000}</style></head><body><canvas id="c" width="720" height="1280"></canvas>
<div style="font-family:Hind;font-weight:600">अ a</div><div style="font-family:Hind;font-weight:700">अ a</div>
<script>window.HANDLE=${JSON.stringify(process.env.HANDLE || '@YOURHANDLE')};</script></body></html>`;

(async () => {
  const [story, mode, arg] = process.argv.slice(2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 } });
  await page.setContent(html);
  await page.evaluate(async () => { await document.fonts.load('600 31px Hind', 'अ'); await document.fonts.load('700 31px Hind', 'अa'); await document.fonts.ready; });
  await page.addScriptTag({ path: path.join(D, 'scene.js') });
  await page.addScriptTag({ path: path.resolve(story) });
  const grab = async t => Buffer.from((await page.evaluate(t => { renderFrame(t); return document.getElementById('c').toDataURL('image/png').split(',')[1]; }, t)), 'base64');
  if (mode === 'preview') {
    for (const t of arg.split(',').map(Number)) fs.writeFileSync(path.resolve(`prev_${t}.png`), await grab(t));
  } else {
    const fps = 30, dur = await page.evaluate(() => DURATION);
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', arg], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < Math.round(dur * fps); i++) { const buf = await grab(i / fps); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await browser.close();
})();
