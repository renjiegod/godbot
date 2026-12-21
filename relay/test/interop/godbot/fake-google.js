// A fake Google OAuth token endpoint and FCM HTTP v1 API for the push tests.
import { generateKeyPairSync } from 'node:crypto'
import { writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { join } from 'node:path'

export async function startFakeGoogle() {
  const messages = []
  const gone = new Set()
  const server = createServer((req, res) => {
    let body = ''
    req.on('data', chunk => { body += chunk })
    req.on('end', () => {
      if (req.method === 'POST' && req.url === '/token') {
        const form = new URLSearchParams(body)
        if (form.get('grant_type') !== 'urn:ietf:params:oauth:grant-type:jwt-bearer' || !form.get('assertion')) {
          res.writeHead(400).end()
          return
        }
        res.writeHead(200, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ access_token: 'fake-access', token_type: 'Bearer', expires_in: 3600 }))
        return
      }
      const match = /^\/v1\/projects\/([^/]+)\/messages:send$/.exec(req.url ?? '')
      if (req.method === 'POST' && match && req.headers.authorization === 'Bearer fake-access') {
        const { message } = JSON.parse(body)
        messages.push({ project: match[1], ...message })
        if (gone.has(message.token)) {
          res.writeHead(404, { 'content-type': 'application/json' })
          res.end(JSON.stringify({ error: { code: 404, status: 'NOT_FOUND', details: [{ '@type': 'type.googleapis.com/google.firebase.fcm.v1.FcmError', errorCode: 'UNREGISTERED' }] } }))
          return
        }
        res.writeHead(200, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ name: `projects/${match[1]}/messages/${messages.length}` }))
        return
      }
      res.writeHead(404).end()
    })
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address()
  const url = `http://127.0.0.1:${port}`
  return {
    url,
    messages,
    gone,
    /** Writes a service account key whose token_uri is this server. */
    credentials(dir) {
      const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } })
      const file = join(dir, 'service-account.json')
      writeFileSync(file, JSON.stringify({
        type: 'service_account',
        project_id: 'godbot-interop',
        private_key_id: 'k1',
        private_key: privateKey,
        client_email: 'relay@godbot-interop.iam.gserviceaccount.com',
        token_uri: `${url}/token`,
      }), { mode: 0o600 })
      return file
    },
    close: () => new Promise(resolve => server.close(resolve)),
  }
}
