const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3014, TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', jpg: 'image/jpeg' };
const FILES = ['index.html', 'three.min.js', 'sim.js', 'ideas.js', 'inside.js', 'models.js', 'scene.js', 'game.js', 'assets/grass.jpg', 'assets/concrete.jpg'];
http.createServer((req, res) => {
  const url = req.url.split('?')[0], name = url === '/' ? 'index.html' : url.slice(1);
  if (!FILES.includes(name)) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(path.join(__dirname, name), (err, data) => { if (err) { res.writeHead(404); return res.end('Not found'); } res.writeHead(200, { 'Content-Type': TYPES[name.split('.').pop()], 'Cache-Control': 'no-cache' }); res.end(data); });
}).listen(PORT, () => console.log(`Runway Boss: http://localhost:${PORT}`));
