const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

const envPath = path.resolve(__dirname, "../../.env");
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

const fallbackPort = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const SERVICES_CONFIG = {
  AUTH_SERVICE: {
    name: "auth-service",
    port: fallbackPort(process.env.AUTH_SERVICE_PORT, 6001),
  },
  USER_SERVICE: {
    name: "user-service",
    port: fallbackPort(process.env.USER_SERVICE_PORT, 6005),
  },
  NOTES_SERVICE: {
    name: "notes-service",
    port: fallbackPort(process.env.NOTES_SERVICE_PORT, 6002),
  },
  PRODUCT_SERVICE: {
    name: "product-service",
    port: fallbackPort(process.env.PRODUCT_SERVICE_PORT, 6003),
  },
  ORDER_SERVICE: {
    name: "order-service",
    port: fallbackPort(process.env.ORDER_SERVICE_PORT, 6004),
  },
  API_GATEWAY: {
    name: "api-gateway",
    port: fallbackPort(process.env.API_GATEWAY_PORT, 5000),
  },
  FRONTEND: {
    name: "frontend",
    port: fallbackPort(process.env.FRONTEND_PORT, 3000),
  },
};

module.exports = {
  SERVICES_CONFIG,
};

