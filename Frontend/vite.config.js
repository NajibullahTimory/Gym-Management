import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const target = "http://127.0.0.1:5000";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "127.0.0.1",
    port: 3000,
    strictPort: true,
    cors: false,
    fs: { allow: [".", fileURLToPath(new URL("../database/shared", import.meta.url))] },
    proxy: {
      "/api": {
        target,
        changeOrigin: true,
        configure(proxy) {
          proxy.on("proxyReq", (outgoing, request) => {
            const { origin, host } = request.headers;
            if (["127.0.0.1:3000", "localhost:3000"].includes(host) && origin === "http://" + host) {
              outgoing.setHeader("origin", target);
            }
          });
        },
      },
    },
  },
});
