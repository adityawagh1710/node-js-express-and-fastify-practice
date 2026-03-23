const pino = require('pino')

const logger = pino({
  level: 'info',
  base: {
    service: process.env.NEW_RELIC_APP_NAME ?? 'my-node-dev-app',
    env: process.env.NODE_ENV
  }
})

module.exports = logger