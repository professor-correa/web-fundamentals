import http from 'node:http'

const PORT = 3000
const courses = [{ id: 1, nome: 'HTML' }, { id: 2, nome: 'CSS' }]

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}

function readBody(req) {
  return new Promise((resolve) => {
    let body = ''
    req.on('data', (chunk) => (body += chunk))
    req.on('end', () => resolve(body ? JSON.parse(body) : {}))
  })
}

const server = http.createServer(async (req, res) => {
  console.log(`${req.method} ${req.url}`)

  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    return res.end('<h1>Olá, HTTP!</h1>')
  }

  if (req.method === 'GET' && req.url === '/cursos') {
    return sendJson(res, 200, courses)
  }

  if (req.method === 'POST' && req.url === '/cursos') {
    const { nome } = await readBody(req)
    if (!nome) return sendJson(res, 400, { erro: 'O campo nome é obrigatório' })

    const course = { id: courses.length + 1, nome }
    courses.push(course)
    return sendJson(res, 201, course)
  }

  if (req.url === '/antigo') {
    res.writeHead(301, { Location: '/' })
    return res.end()
  }

  sendJson(res, 404, { erro: 'Rota não encontrada' })
})

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})
