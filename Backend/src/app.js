import express from "express";
import { fileURLToPath } from "node:url";
import { localOnly, errors } from "./middleware/http.js";
import { recordRoutes } from "./routes/records.routes.js";

export function createApp(store) {
  const app = express();
  app.disable("x-powered-by");
  app.use(localOnly);
  app.use("/api/import", express.json({ limit: "100mb" }));
  app.use("/api", express.json({ limit: "10mb" }), recordRoutes(store));
  app.use(
    express.static(fileURLToPath(new URL("../../Frontend/dist/", import.meta.url)), { index: "index.html" }),
  );
  app.use((req, res) => res.sendStatus(404));
  app.use(errors);
  return app;
}
