import { defineConfig, devices } from "@playwright/test";

// End-to-end checks against a production build: npm run build, then npm run test:e2e.
// BASE_URL=https://corbel-ash.vercel.app npm run test:e2e runs them against the live site instead.
const port = Number(process.env.PORT ?? 3100);
const external = process.env.BASE_URL;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 3,
  reporter: "list",
  use: { baseURL: external ?? `http://localhost:${port}`, trace: "off" },
  webServer: external ? undefined : {
    command: `npx next start -p ${port}`,
    port,
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
});
