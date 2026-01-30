// src/functions/index.js
// Wrapper to expose validateCPF handler using the classic Azure Functions model (function.json)

const handler = require('./validateCPF');

module.exports = async function (context, req) {
  return handler(context, req);
};
