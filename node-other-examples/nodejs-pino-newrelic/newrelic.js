'use strict'
require('dotenv').config()

console.log(process.env.NEW_RELIC_LICENSE_KEY);

exports.config = {
  app_name: [process.env.NEW_RELIC_APP_NAME],
  license_key: process.env.NEW_RELIC_LICENSE_KEY,
  logging: {
    level: 'info'
  },

  application_logging: {
    forwarding: {
      enabled: true
    }
  },

  distributed_tracing: {
    enabled: true
  }
}
