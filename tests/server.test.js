const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("http");
const { createServer } = require("../server");

const startServer = () =>
  new Promise((resolve) => {
    const server = createServer();
    server.listen(0, () => resolve(server));
  });

const stopServer = (server) =>
  new Promise((resolve, reject) => {
    server.close((err) => {
      if (err) {
        reject(err);
        return;
      }
      resolve();
    });
  });

const makeRequest = (server, path) => {
  const { port } = server.address();

  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port,
        path,
        method: "GET",
        timeout: 5_000
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            statusCode: res.statusCode,
            body: Buffer.concat(chunks).toString()
          });
        });
      }
    );

    req.on("error", reject);
    req.end();
  });
};

test("GET /api responds with a JSON payload", async (t) => {
  const server = await startServer();
  t.after(() => stopServer(server));

  const response = await makeRequest(server, "/api");
  const payload = JSON.parse(response.body);

  assert.strictEqual(response.statusCode, 200);
  assert.deepStrictEqual(payload, { message: "Hello from /api" });
});

test("GET /unknown responds with 404", async (t) => {
  const server = await startServer();
  t.after(() => stopServer(server));

  const response = await makeRequest(server, "/unknown");
  const payload = JSON.parse(response.body);

  assert.strictEqual(response.statusCode, 404);
  assert.deepStrictEqual(payload, { error: "Not Found" });
});
