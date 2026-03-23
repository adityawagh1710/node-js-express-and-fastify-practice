const fp = require('fastify-plugin')
const { MongoClient, GridFSBucket } = require('mongodb')

async function mongoPlugin(fastify) {
  const client = new MongoClient(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000
  })

  await client.connect()

  const db = client.db(process.env.DB_NAME)
  const bucket = new GridFSBucket(db)

  fastify.decorate('mongo', { client, db, bucket })

  fastify.addHook('onClose', async () => {
    await client.close()
  })
}

module.exports = fp(mongoPlugin)