require('dotenv').config()

const logStatus = process.env.NEW_RELIC_LOG === 'true';

if (logStatus) {
   require('newrelic')
}


// console.log('NR key exists:', !!process.env.NEW_RELIC_LICENSE_KEY)

const logger = require('./logger')

logger.info('Application started test 9876')
logger.warn({ userId: 123 }, 'User warning example')
logger.error(new Error('Something failed'), 'Error occurred')