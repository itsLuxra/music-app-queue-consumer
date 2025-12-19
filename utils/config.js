require('dotenv').config();

const getEnv = (key, defaultValue = undefined, { required = false } = {}) => {
  const value = process.env[key];
  if ((value === undefined || value === '') && required && defaultValue === undefined) {
    throw new Error(`Environment variable ${key} is required`);
  }
  return value !== undefined && value !== '' ? value : defaultValue;
};

const config = {
  app: {
    host: getEnv('HOST'),
    port: getEnv('PORT'),
  },
  db: {
    host: getEnv('DB_HOST'),
    port: getEnv('DB_PORT'),
    user: getEnv('DB_USER'),
    pass: getEnv('DB_PASS'),
    name: getEnv('DB_NAME'),
  },
  smtp: {
    host: getEnv('SMTP_HOST'),
    port: getEnv('SMTP_PORT'),
    user: getEnv('SMTP_USER'),
    pass: getEnv('SMTP_PASS'),
  },
  rabbitmq: {
    server: getEnv('RABBITMQ_SERVER'),
  },
};

module.exports = config;
