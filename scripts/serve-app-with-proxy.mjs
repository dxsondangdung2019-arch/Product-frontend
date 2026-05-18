import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..", "dist");
const port = Number(process.env.PORT || 4173);
const apiTarget = process.env.API_TARGET || "http://mockoon:3001";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

const readRequestBody = async (request) => {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(Buffer.from(chunk));
  }
  return chunks.length ? Buffer.concat(chunks) : undefined;
};

const serveStatic = async (request, response) => {
  const requestUrl = new URL(
    request.url || "/",
    `http://${request.headers.host}`,
  );
  const decodedPath = decodeURIComponent(requestUrl.pathname);
  const safePath = decodedPath === "/" ? "/index.html" : decodedPath;
  const filePath = path.join(rootDir, safePath);

  if (!filePath.startsWith(rootDir)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  let resolvedPath = filePath;
  if (!fs.existsSync(resolvedPath) || fs.statSync(resolvedPath).isDirectory()) {
    resolvedPath = path.join(rootDir, "index.html");
  }

  try {
    const fileBuffer = await fs.promises.readFile(resolvedPath);
    const ext = path.extname(resolvedPath).toLowerCase();
    response.writeHead(200, {
      "Content-Type": mimeTypes[ext] || "application/octet-stream",
      "Cache-Control":
        ext === ".html" ? "no-store" : "public, max-age=31536000, immutable",
    });
    response.end(fileBuffer);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
};

const proxyApi = async (request, response) => {
  const requestUrl = new URL(
    request.url || "/",
    `http://${request.headers.host}`,
  );
  const upstreamUrl = new URL(
    requestUrl.pathname.replace(/^\/api/, "") + requestUrl.search,
    apiTarget,
  );
  const body = await readRequestBody(request);
  const upstreamResponse = await fetch(upstreamUrl, {
    method: request.method,
    headers: {
      "Content-Type": request.headers["content-type"] || "application/json",
      Authorization: request.headers.authorization || "",
    },
    body:
      body && request.method !== "GET" && request.method !== "HEAD"
        ? body
        : undefined,
    duplex: body ? "half" : undefined,
  });

  response.writeHead(
    upstreamResponse.status,
    Object.fromEntries(upstreamResponse.headers.entries()),
  );
  if (upstreamResponse.body) {
    await pipeline(upstreamResponse.body, response);
  } else {
    response.end();
  }
};

const server = http.createServer(async (request, response) => {
  try {
    if (request.url?.startsWith("/api/")) {
      await proxyApi(request, response);
      return;
    }

    if (request.url === "/api") {
      response.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
      });
      response.end(JSON.stringify({ status: "ok" }));
      return;
    }

    await serveStatic(request, response);
  } catch (error) {
    response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    response.end(error instanceof Error ? error.message : "Server error");
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`App server listening on http://0.0.0.0:${port}`);
});
