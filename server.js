"use strict";

const http = require("http");
const url = require("url");

const PORT = process.env.PORT || 3000;

const requestHandler = (req, res) => {
  const { pathname } = url.parse(req.url, true);

  if (req.method === "GET" && pathname === "/api") {
    const payload = { message: "Hello from /api" };
    const data = JSON.stringify(payload);

    res.writeHead(200, {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(data)
    });
    res.end(data);
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
};

const createServer = () => http.createServer(requestHandler);

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

module.exports = { createServer };
