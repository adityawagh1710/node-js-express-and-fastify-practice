const Fastify = require('fastify')
const multipart = require('@fastify/multipart')

async function buildApp() {
  const app = Fastify({ logger: true })

  await app.register(require('./plugins/mongo'))
  await app.register(multipart)

  await app.register(require('./routes/health'))
  await app.register(require('./routes/files'))

  return app
}

module.exports = buildApp