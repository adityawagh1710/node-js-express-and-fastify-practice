module.exports = async function (fastify) {

  fastify.get('/health', async () => {
    const { client } = fastify.mongo
    const isConnected = client.topology?.isConnected()

    return {
      app: 'running',
      database: isConnected ? 'connected' : 'disconnected',
      timestamp: new Date()
    }
  })

  fastify.get('/mongo-status', async () => {
    try {
      const adminDb = fastify.mongo.db.admin()
      const result = await adminDb.ping()

      return { status: 'connected', mongo: result }
    } catch (error) {
      return { status: 'disconnected', error: error.message }
    }
  })
}