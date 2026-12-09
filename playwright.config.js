import { defineConfig } from "@playwright/test";

const origin = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: origin,
    browserName: "chromium",
  },
  webServer: {
    command: "npm start",
    env: { HOST: "127.0.0.1", PORT: "4173" },
    url: origin,
  },
});
