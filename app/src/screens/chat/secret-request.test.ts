import assert from 'node:assert/strict'
import test from 'node:test'
import { hostText, setLang } from '../../ui/i18n.ts'
import { secretRequestError } from './secret-request.ts'

const refused = (message: string) => Object.assign(new Error(message), { code: 'bot/refused' })
const legacy = 'Could not save the key in the vault'

test('vault failures show recovery guidance for raw and already translated host replies', () => {
  const cases = [
    ['The local vault key is missing. For an older macOS vault, stop Godbot on that Mac, run godbot migrate vault-key, then start Godbot and retry.', /本地主密钥.*godbot migrate vault-key/],
    ['The vault is locked. Unlock it on the host and retry.', /解锁/],
    ['The vault could not be read. Check the vault and its key on the host before retrying.', /检查.*主密钥/],
    [legacy, /未能保存/],
  ] as const
  for (const [message, pattern] of cases) {
    setLang('en')
    assert.equal(secretRequestError(refused(message)), message)
    setLang('zh')
    const translated = hostText(message)
    assert.match(translated, pattern)
    assert.equal(secretRequestError(refused(message)), translated)
    assert.equal(secretRequestError(refused(translated)), translated)
  }
})

test('secret cards distinguish device unlock, settled requests and unknown failures without echoing input', () => {
  setLang('en')
  assert.equal(secretRequestError({ code: 'unlock/canceled' }), '')
  assert.match(secretRequestError({ code: 'unlock/unavailable' }), /screen lock/)
  assert.equal(secretRequestError(refused('This request is gone')), 'This request is gone')
  assert.equal(secretRequestError(refused('This request was already answered')), 'This request was already answered')
  for (const failure of [null, refused(legacy + ' fixture-value'), { code: 'offline', message: 'fixture-value' }]) {
    const message = secretRequestError(failure)
    assert.match(message, /retry/)
    assert.doesNotMatch(message, /fixture-value/)
  }
})
