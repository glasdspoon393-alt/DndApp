export const config = {
  PORT: process.env.PORT || 5500,
  HOST: process.env.HOST || '0.0.0.0',
  ENV: process.env.NODE_ENV || 'development',
  API_BASE: '/api'
};

export default config;
