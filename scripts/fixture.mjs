#!/usr/bin/env node
// Local HTTP fixture used by e2e tests and manual acceptance. Prints one JSON
// line with the selected port, then serves deterministic endpoints.
import http from 'node:http'

const server = http.createServer((request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1')
  if (url.pathname === '/health') {
    response.writeHead(200, { 'content-type': 'application/json' })
    response.end(JSON.stringify({ status: 'ok', service: 'vulfinder-fixture' }))
    return
  }
  if (url.pathname === '/login') {
    response.writeHead(200, { 'content-type': 'text/html' })
    response.end('<!doctype html><title>fixture login</title><form method="post">fixture</form>')
    return
  }
  response.writeHead(404, { 'content-type': 'text/plain' })
  response.end('not found')
})

server.listen(0, '127.0.0.1', () => {
  const address = server.address()
  console.log(JSON.stringify({ port: address.port, url: `http://127.0.0.1:${address.port}` }))
})

process.on('SIGTERM', () => server.close(() => process.exit(0)))
process.on('SIGINT', () => server.close(() => process.exit(0)))
