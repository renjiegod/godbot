import assert from 'node:assert/strict'
import test from 'node:test'
import { copyTransferImage, saveTransferImage } from '../../src/client/file-transfer-image.js'

test('copy writes PNG pixels at their original dimensions during the initiating gesture', async t => {
  const image = { naturalWidth: 800, naturalHeight: 600, width: 80, height: 60 }
  let encoded
  const canvas = {
    getContext: () => ({ drawImage: (...args) => assert.deepEqual(args, [image, 0, 0]) }),
    toBlob(callback, type) { assert.equal(type, 'image/png'); encoded = callback },
  }
  globalThis.document = { createElement: () => canvas }
  globalThis.ClipboardItem = class { constructor(data) { this.data = data } }
  t.after(() => { delete globalThis.document; delete globalThis.ClipboardItem; delete navigator.clipboard })
  let item
  navigator.clipboard = { write: async ([value]) => { item = value; await value.data['image/png'] } }
  const writing = copyTransferImage(image)
  assert.ok(item.data['image/png'] instanceof Promise)
  assert.deepEqual([canvas.width, canvas.height], [800, 600])
  const pixels = new Blob(['pixels'], { type: 'image/png' })
  encoded(pixels)
  await writing
  assert.equal(await item.data['image/png'], pixels)
})

test('save streams original bytes into the chosen file and skips the fetch on cancellation', async t => {
  const url = '/api/godbot/transfers/items/example/download'
  const name = '图片.gif'
  const bytes = Uint8Array.of(0x47, 0x49, 0x46, 0x38)
  const chunks = []
  globalThis.window = { showSaveFilePicker: async options => {
    assert.deepEqual(options, { suggestedName: name })
    return { createWritable: () => new WritableStream({ write: chunk => chunks.push(chunk) }) }
  } }
  t.after(() => { delete globalThis.window })
  const fetch = t.mock.method(globalThis, 'fetch', async (path, options) => {
    assert.equal(path, url)
    assert.equal(options.credentials, 'same-origin')
    return new Response(bytes)
  })
  await saveTransferImage(url, name)
  assert.deepEqual(chunks, [bytes])
  window.showSaveFilePicker = () => Promise.reject(new DOMException('Cancel', 'AbortError'))
  await assert.rejects(saveTransferImage(url, name), { name: 'AbortError' })
  assert.equal(fetch.mock.callCount(), 1)
})

test('browsers without a save picker download the original URL with its filename', async t => {
  let clicked
  const link = { click() { clicked = true } }
  globalThis.window = {}
  globalThis.document = { createElement: tag => { assert.equal(tag, 'a'); return link } }
  t.after(() => { delete globalThis.window; delete globalThis.document })
  await saveTransferImage('/original', 'photo.webp')
  assert.ok(clicked)
  assert.equal(link.href, '/original')
  assert.equal(link.download, 'photo.webp')
})
