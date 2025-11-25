const express = require("express");
const app = express();
const getServicePort = require("../../shared/utils/getServicePort");
const port = getServicePort("auth-service");

if (!port) {
  console.error("No port configured for auth-service. Check your .env file.");
  process.exit(1);
}

app.get("/", (req, res) => {
  res.send("welcome to notehub auth service");
});

app.listen(port, () => {
  console.log(`Auth service listening on port ${port}`);
});
