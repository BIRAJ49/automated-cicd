const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ service: notifications, status: 'ok' }));
});

server.listen(PORT, () => {
  console.log(`notifications service listening on port ${PORT}`);
});
