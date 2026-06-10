// FIXED VULN-3: secrets loaded from environment variables, not hardcoded
module.exports = {
  JWT_SECRET: process.env.JWT_SECRET,
  DB_PASSWORD: process.env.DB_PASSWORD,
  API_KEY: process.env.API_KEY,
  PORT: process.env.PORT || 3000
};
