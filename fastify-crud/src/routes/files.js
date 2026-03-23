const fileController = require('../controllers/fileController')

module.exports = async function (fastify) {

  fastify.post('/upload-json', fileController.uploadJson)
  fastify.get('/files', fileController.list)
  fastify.get('/file/:id', fileController.getById)
  fastify.delete('/file/:id', fileController.remove)
}