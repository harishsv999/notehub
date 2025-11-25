const { spawn } = require("node:child_process");
const path = require("node:path");
const dotenv = require("dotenv");

const envPath = path.resolve(__dirname, "../../.env");
dotenv.config({ path: envPath });

const port = process.env.FRONTEND_PORT || "3000";

const devProcess = spawn(
  "npx",
  ["next", "dev", "-p", port],
  {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: {
      ...process.env,
      PORT: port,
    },
  }
);

devProcess.on("close", code => {
  process.exit(code ?? 0);
});

