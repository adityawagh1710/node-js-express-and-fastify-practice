const { ObjectId } = require('mongodb')

exports.uploadJson = async function (req, reply) {

  if (!req.body) {
    return reply.code(400).send({ error: "Body is missing" })
  }

  const { filename, filedata, contentType } = req.body

  if (!filename || !filedata) {
    return reply.code(400).send({
      error: "filename and filedata are required"
    })
  }

  const buffer = Buffer.from(filedata, 'base64')
  const { bucket } = req.server.mongo

  const uploadStream = bucket.openUploadStream(filename, {
    contentType: contentType || 'application/octet-stream'
  })

  uploadStream.end(buffer)

  return {
    message: 'File uploaded successfully (JSON)',
    fileId: uploadStream.id
  }
}

exports.list = async function (req) {
  const { db } = req.server.mongo

  const files = await db.collection('fs.files')
    .find({})
    .toArray()

  return files
}

exports.getById = async function (req, reply) {
  const { bucket } = req.server.mongo
  const fileId = new ObjectId(req.params.id)

  reply.type('application/octet-stream')

  return bucket.openDownloadStream(fileId)
}

exports.remove = async function (req) {
  const { bucket } = req.server.mongo
  const fileId = new ObjectId(req.params.id)

  await bucket.delete(fileId)

  return { message: 'File deleted successfully' }
}