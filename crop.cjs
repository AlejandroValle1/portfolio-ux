const { execFile } = require('child_process');
const path = require('path');
const fs = require('fs');

// Crop the "Iterar" region and the connectors from anim_1.00.png, anim_1.25.png, etc.
// In 1280x720, "Iterar" is around x: 800 to 1250, y: 550 to 650
const html = `<!DOCTYPE html>
<html>
<body>
<canvas id="c" width="450" height="200"></canvas>
<script>
  async function crop() {
    const times = [1.0, 1.25, 1.5, 1.75, 2.0, 2.25, 2.5, 2.75, 3.0];
    for (let t of times) {
      const img = new Image();
      img.src = 'anim_' + t.toFixed(2) + '.png';
      await new Promise(r => img.onload = r);
      const c = document.getElementById('c');
      const ctx = c.getContext('2d');
      // Crop the iterar region
      ctx.drawImage(img, 850, 560, 400, 120, 0, 0, 400, 120);
      const dataUrl = c.toDataURL();
      // Send to log or write
      console.log('Processed', t);
    }
  }
  crop();
</script>
</body>
</html>`;
fs.writeFileSync('public/crop.html', html);
