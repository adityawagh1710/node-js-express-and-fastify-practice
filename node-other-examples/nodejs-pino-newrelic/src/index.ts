import 'newrelic'   // MUST be first import

import { logger } from './logger'

logger.info('Application started 123')

// setTimeout(() => {
//   logger.error({ userId: 123 }, 'Test error log')
// }, 1000)
