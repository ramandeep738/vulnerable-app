// App configuration
module.exports = {
  JWT_SECRET: "supersecret123",           // VULN-3: hardcoded weak secret
  DB_PASSWORD: "admin1234",               // VULN-3: hardcoded credential
  API_KEY: "sk-prod-abc123xyz789secret",  // VULN-3: hardcoded API key
  PORT: 3000
};
