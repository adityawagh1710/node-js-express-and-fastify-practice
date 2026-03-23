'use strict'
require('dotenv').config()

exports.config = {
  license_key: process.env.NEW_RELIC_LICENSE_KEY,
  app_name: [process.env.NEW_RELIC_APP_NAME],

  application_logging: {
    enabled: true,
    forwarding: {
      enabled: true
    }
  },

  logging: {
    level: 'trace'
  }
}
