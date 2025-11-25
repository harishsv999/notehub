const { SERVICES_CONFIG } = require("../config/services.config");

function getServicePort(serviceName) {
  const serviceEntry = Object.values(SERVICES_CONFIG).find(
    service => service.name === serviceName
  );

  return serviceEntry ? serviceEntry.port : undefined;
}

module.exports = getServicePort;

