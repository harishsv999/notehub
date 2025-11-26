const express = require("express");
const app = express();
const getServicePort = require("../../shared/utils/getServicePort");
const port = getServicePort("user-service");

if (!port) {
  console.error("No port configured for user-service. Check your .env file.");
  process.exit(1);
}

app.get("/", (_req, res) => {
  res.send("welcome to notehub user service");
});

app.listen(port, () => {
  console.log(`User service listening on port ${port}`);
});


