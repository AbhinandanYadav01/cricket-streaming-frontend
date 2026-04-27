import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const streamMap = {
  "123": [
    { url: "https://invalid-stream.local/primary" },
    { url: "https://invalid-stream.local/backup" },
    { url: "https://player.vimeo.com/video/76979871?h=8272103f6e" },
  ],
  "ipl-2026-final": [
    { url: "https://invalid-stream.local/main" },
    { url: "https://player.vimeo.com/video/357274789?h=03c98f2f0b" },
    { url: "https://player.vimeo.com/video/76979871?h=8272103f6e" },
  ],
};

function mockStreamsApi() {
  return {
    name: "mock-streams-api",
    configureServer(server) {
      server.middlewares.use("/api/match", (req, res, next) => {
        const match = req.url?.match(/^\/([^/]+)\/streams$/);

        if (!match) {
          next();
          return;
        }

        const matchId = decodeURIComponent(match[1]);
        const streams = streamMap[matchId] || streamMap["123"];

        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ streams }));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), mockStreamsApi()],
  server: {
    port: 3000,
    strictPort: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
});
