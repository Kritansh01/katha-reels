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
  let timing = null;
  let take = null;
  if (process.env.VOICE_DIR && fs.existsSync(path.join(process.env.VOICE_DIR, 'timeline.json'))) take = await page.evaluate(d => applyTimeline(d), JSON.parse(fs.readFileSync(path.join(process.env.VOICE_DIR, 'timeline.json'))));
  else if (process.env.VOICE_DIR) timing = await page.evaluate(d => applyTiming(d), JSON.parse(fs.readFileSync(path.join(process.env.VOICE_DIR, 'durs.json'))));
  if (mode === 'items') { console.log(JSON.stringify(await page.evaluate(() => narrationItems()))); await browser.close(); return; }
  if (mode === 'script') { console.log(JSON.stringify(await page.evaluate(() => narration()))); await browser.close(); return; }
  if (mode === 'cover') {
    const png = await page.evaluate(() => { renderFrame(0.5); const o = document.createElement('canvas'); o.width = 1080; o.height = 1920; o.getContext('2d').drawImage(document.getElementById('c'), 0, 0, 1080, 1920); return o.toDataURL('image/png').split(',')[1]; });
    fs.writeFileSync(arg, Buffer.from(png, 'base64')); await browser.close(); return;
  }
  if (mode === 'preview') {
    for (const t of arg.split(',').map(Number)) fs.writeFileSync(path.resolve(`prev_${t}.png`), await grab(t));
  } else {
    const fps = 30, dur = await page.evaluate(() => totalDuration());
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', arg], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < Math.round(dur * fps); i++) { const buf = await grab(i / fps); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    // audio: soft drone bed, plus voice clips placed at their subtitle times (drone ducks under the voice)
    const tmp = arg + '.video.mp4'; fs.renameSync(arg, tmp);
    const mood = await page.evaluate(() => window.MOOD || '');
    const drone = mood === 'horror' ? `aevalsrc='(0.12*sin(2*PI*55*t)+0.09*sin(2*PI*58.27*t)+0.06*sin(2*PI*77.78*t)*(0.6+0.4*sin(2*PI*0.11*t))+0.03*sin(2*PI*116.5*t)*(0.5+0.5*sin(2*PI*0.07*t+2)))':s=44100:d=${dur}` : `aevalsrc='(0.10*sin(2*PI*130.81*t)+0.07*sin(2*PI*196*t)*(0.7+0.3*sin(2*PI*0.2*t))+0.05*sin(2*PI*261.63*t)*(0.6+0.4*sin(2*PI*0.13*t+1))+0.03*sin(2*PI*392*t)*(0.5+0.5*sin(2*PI*0.5*t)))':s=44100:d=${dur}`;
    const args = ['-y', '-v', 'error', '-i', tmp, '-f', 'lavfi', '-i', drone];
    let fc = `[1]aecho=0.8:0.7:120|260:0.35|0.2,lowpass=f=1800,afade=t=in:d=1.5,afade=t=out:st=${Math.max(0, dur - 2)}:d=2,volume=${timing ? 0.5 : take ? 0.3 : 1.4}[bed]`;
    let mix = '[bed]';
    if (timing) {
      timing.place.forEach((p, j) => { args.push('-i', path.join(process.env.VOICE_DIR, String(p.i).padStart(2, '0') + '.mp3')); const ms = Math.round(p.start * 1000); fc += `;[${j + 2}]adelay=${ms}|${ms},volume=1.6[v${j}]`; mix += `[v${j}]`; });
      fc += `;${mix}amix=inputs=${timing.place.length + 1}:normalize=0:duration=first,alimiter=limit=0.95[a]`;
    } else if (take) {
      args.push('-i', path.join(process.env.VOICE_DIR, 'voice.wav')); const ms = Math.round(take.voiceAt * 1000);
      fc += `;[2]adelay=${ms}|${ms},volume=1.6,asplit=2[v][vsc]`;
      const SFX = path.join(__dirname, '..', 'assets', 'sfx');
      if (fs.existsSync(path.join(SFX, 'bed.mp3'))) {
        // cinematic layer: ambient bed that swells in the gaps (ducked under the voice), whoosh on scene cuts, boom after twists
        const tl = JSON.parse(fs.readFileSync(path.join(process.env.VOICE_DIR, 'timeline.json')));
        const items = await page.evaluate(() => narrationItems());
        const booms = items.map((it, i) => (it.pause || 0) >= 0.5 ? take.voiceAt + tl[i].end + 0.05 : null).filter(x => x != null);
        const cuts = (await page.evaluate(() => SCENES.map(s => s.a))).map(a => a + take.voiceAt).filter(t => t > 0.5 && !booms.some(b => Math.abs(b - t) < 1.2));
        const bedFile = mood === 'horror' && fs.existsSync(path.join(SFX, 'bed_horror.mp3')) ? 'bed_horror.mp3' : 'bed.mp3';
        args.push('-stream_loop', '-1', '-i', path.join(SFX, bedFile));
        fc += `;[3]atrim=0:${dur},afade=t=in:d=1,afade=t=out:st=${Math.max(0, dur - 2)}:d=2,volume=1.0[amb0];[amb0][vsc]sidechaincompress=threshold=0.04:ratio=3:attack=30:release=350[amb]`;
        let k = 4, fx = '';
        for (const t of cuts) { args.push('-i', path.join(SFX, 'whoosh.mp3')); const m = Math.round((t - 0.35) * 1000); fc += `;[${k}]adelay=${m}|${m},volume=0.45[w${k}]`; fx += `[w${k}]`; k++; }
        for (const t of booms) { args.push('-i', path.join(SFX, 'boom.mp3')); const m = Math.round(t * 1000); fc += `;[${k}]adelay=${m}|${m},volume=0.8[w${k}]`; fx += `[w${k}]`; k++; }
        const n = 3 + k - 4;
        fc += `;[bed][amb][v]${fx}amix=inputs=${n}:normalize=0:duration=first,alimiter=limit=0.95[a]`;
      } else fc += `;[bed][v]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]`;
    } else fc = fc.replace('[bed]', '[a]');
    args.push('-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', arg);
    await new Promise((res, rej) => spawn('ffmpeg', args, { stdio: 'inherit' }).on('close', c => c ? rej(new Error('ffmpeg ' + c)) : res()));
    fs.unlinkSync(tmp);
  }
  await browser.close();
})();
