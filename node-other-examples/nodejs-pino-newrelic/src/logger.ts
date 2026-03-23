import pino from 'pino'
import dotenv from 'dotenv';
dotenv.config();

console.log(process.env.NODE_ENV);

export const logger = pino({
  level: 'info',
  base: {
    service: process.env.NEW_RELIC_APP_NAME,
    env: process.env.NODE_ENV
  }
})

