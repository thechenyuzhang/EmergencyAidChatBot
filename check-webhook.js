'use strict'

// Offline contract checks. No external packages, sockets or real credentials.
const assert = require('node:assert/strict')
const { randomUUID } = require('node:crypto')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { runInNewContext } = require('node:vm')
const source = readFileSync(join(__dirname, 'index.js'), 'utf8')
const page = randomUUID()
const verify = randomUUID()

function load(env) {
    const routes = {}
    const logs = []
    const requests = []
    const app = {
        set() {}, use() {}, listen() {},
        get(path, fn) { routes['GET ' + path] = fn },
        post(path, fn) { routes['POST ' + path] = fn }
    }
    const record = (...args) => logs.push(args)
    const stubs = {
        express: () => app,
        'body-parser': { urlencoded() {}, json() {} },
        request(options, callback) {
            requests.push(options)
            callback(new Error(page), undefined, undefined)
            const body = { error: { message: verify } }
            callback(null, { statusCode: 400, body }, body)
        }
    }
    runInNewContext(source, {
        process: { env },
        console: { log: record, error: record },
        require(name) {
            assert.ok(Object.hasOwn(stubs, name))
            return stubs[name]
        }
    }, { timeout: 1000 })
    return { routes, logs, requests }
}

for (const env of [{}, { MESSENGER_PAGE_TOKEN: page }, { MESSENGER_VERIFY_TOKEN: verify }]) {
    assert.throws(() => load(env), /MESSENGER_PAGE_TOKEN/)
}
const { routes, logs, requests } = load({
    MESSENGER_PAGE_TOKEN: page,
    MESSENGER_VERIFY_TOKEN: verify
})

function challenge(value) {
    const responses = []
    const res = {
        code: 200,
        status(code) { this.code = code; return this },
        send(body) { responses.push([this.code, body]) }
    }
    routes['GET /webhook/']({ query: {
        'hub.verify_token': value, 'hub.challenge': 'sample'
    } }, res)
    return responses
}
assert.deepEqual(challenge(verify), [[200, 'sample']])
assert.deepEqual(challenge(randomUUID()), [[403, 'Verification failed']])
assert.equal(requests.length, 0)

for (const text of ['demo', 'bleeding', 'bee sting']) {
    const event = { sender: { id: 'fixture' }, message: { text } }
    const statuses = []
    routes['POST /webhook/']({ body: { entry: [{ messaging: [event] }] } },
        { sendStatus: status => statuses.push(status) })
    assert.deepEqual(statuses, [200])
}
assert.equal(requests.length, 3)
for (const options of requests) {
    assert.equal(options.method, 'POST')
    assert.equal(options.headers.Authorization, 'Bearer ' + page)
    assert.ok(!options.qs && !options.url.includes('?'))
    assert.ok(!JSON.stringify(options.json).includes(page))
    assert.equal(options.json.recipient.id, 'fixture')
}
assert.equal(logs.length, 6)
for (const entry of logs) assert.deepEqual(entry, ['Messenger delivery failed'])
console.log('Passed configuration, verification, three reply paths and redacted errors.')
