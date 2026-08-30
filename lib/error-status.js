'use strict'

const {
  kReplyHasStatusCode
} = require('./symbols')

function setErrorStatusCode (reply, err) {
  if (err && Number(err.statusCode) === 204) {
    reply.code(204)
    return
  }
  if (!reply[kReplyHasStatusCode] || reply.statusCode === 200) {
    const statusCode = err && (err.statusCode || err.status)
    reply.code(statusCode >= 400 ? statusCode : 500)
  }
}

module.exports = { setErrorStatusCode }
