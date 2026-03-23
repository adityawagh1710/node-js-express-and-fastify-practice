require('dotenv').config()
const buildApp = require('./app')

const start = async () => {
  const app = await buildApp()

  try {
    await app.listen({
      port: process.env.PORT,
      host: '0.0.0.0'
    })
    console.log(`Server running on port ${process.env.PORT}`)
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()