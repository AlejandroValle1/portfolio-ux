const { execFile } = require('child_process');
const fs = require('fs');
const path = require('path');

// Extraer diferencias entre frames o inspeccionar qué se mueve
// Vamos a capturar frames cada 0.2s desde 1.0s hasta 3.0s
const htmlTemplate = (time) => `<!DOCTYPE html>
<html>
<body style="margin:0;background:#000;">
  <video id="v" src="sample_video.mp4" muted></video>
  <script>
    const v = document.getElementById('v');
    v.currentTime = ${time};
  </script>
</body>
</html>`;

async function run() {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    for (let t = 1.0; t <= 3.0; t += 0.25) {
        fs.writeFileSync('public/temp_frame.html', htmlTemplate(t.toFixed(2)));
        const outPng = path.resolve(`public/anim_${t.toFixed(2)}.png`);
        const args = [
            '--no-sandbox',
            '--headless=new',
            '--disable-gpu',
            '--disable-web-security',
            '--allow-file-access-from-files',
            '--window-size=1280,720',
            '--virtual-time-budget=2000',
            `--screenshot=${outPng}`,
            `file:///${path.resolve('public/temp_frame.html').replace(/\\/g, '/')}`
        ];
        await new Promise((res) => execFile(chromePath, args, res));
        console.log(`Saved anim_${t.toFixed(2)}.png`);
    }
}
run();
