import { access } from "node:fs/promises";
import { join } from "node:path";
import express from "express";

const dist = join(import.meta.dirname, "dist");
const home = join(dist, "index.html");
const notFound = join(dist, "404.html");

await Promise.all([access(home), access(notFound)]).catch((error) => {
  throw new Error("Run npm run build before starting the server.", {
    cause: error,
  });
});

const app = express();
const port = Number(process.env.PORT ?? 80);

app.disable("x-powered-by");
app.use(
  "/assets",
  express.static(join(dist, "assets"), { maxAge: "1y", immutable: true }),
);
app.use(express.static(dist));
app.use((_request, response) => response.status(404).sendFile(notFound));

app.listen(port, process.env.HOST, (error) => {
  if (error) throw error;
  console.log(`Serving the résumé on port ${port}`);
});
