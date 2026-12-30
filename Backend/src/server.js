import { randomBytes } from "node:crypto";
import { spawn } from "node:child_process";
import { createApp } from "./app.js";
import { openStore } from "./services/records.js";
const store = await openStore(
  process.env.GYM_TEST_DB === ":memory:" ? "test_" + randomBytes(12).toString("hex") : undefined,
);
const port = Number(process.env.GYM_TEST_PORT || process.env.GYM_PORT || 5000);
const server = createApp(store).listen(port, "127.0.0.1", () => {
  const url = "http://localhost:" + port;
  console.log(url);
  if (process.argv.includes("--open") && process.platform === "win32")
    spawn("explorer.exe", [url], { windowsHide: true, stdio: "ignore" }).unref();
});
for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => server.close(() => store.close()));
