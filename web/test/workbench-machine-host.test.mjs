import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { WorkbenchMachineHostView } from '../../src/client/workbench-machine-host.js'

const restart = 'Restart the Godbot service on this Mac after the update'
const request = 'Allow Screen Recording for Godbot on the target Mac'

function render(enabled, desktopPermissions, desktopReason = request) {
  const status = { supported: true, enabled, desktopSupported: true, desktopReason, desktopPermissions }
  return renderToStaticMarkup(createElement(WorkbenchMachineHostView, { state: { status, sessions: [] } }))
}

test('an outdated Mac service shows one restart instruction instead of requesting permissions again', () => {
  const permissions = { console: 'unlocked', reason: restart, screenRecordingAvailable: false, accessibilityAvailable: false }
  for (const enabled of [true, false]) {
    const html = render(enabled, permissions)
    assert.match(html, /Wait for tasks to finish.*Terminal on this Mac/)
    assert.equal(html.match(/<code>godbot restart<\/code>/g)?.length, 1)
    assert.equal(html.match(/Restart required/g)?.length, 2)
    assert.doesNotMatch(html, /Permission needed|Request permission|Open Screen Recording settings|Open Accessibility settings/)
    assert.ok(!html.includes(request))
  }
  const partial = render(true, { ...permissions, screenRecordingAvailable: true }, restart)
  assert.match(partial, /Screen Recording.*Granted.*Keyboard and pointer control.*Restart required/)
  assert.doesNotMatch(partial, /Request permission|Open Accessibility settings/)
  assert.ok(!partial.includes(restart))
})

test('normal permission checks retain the appropriate actions and clear the restart notice', () => {
  const permissions = { console: 'unlocked', screenRecordingAvailable: false, accessibilityAvailable: true }
  const pending = render(true, permissions)
  assert.ok(pending.includes(request))
  assert.match(pending, /Permission needed.*Request permission.*Open Screen Recording settings/)
  assert.doesNotMatch(pending, /godbot restart|Open Accessibility settings/)
  const ready = render(true, { ...permissions, screenRecordingAvailable: true }, '')
  assert.equal(ready.match(/Granted/g)?.length, 2)
  assert.doesNotMatch(ready, /godbot restart|Restart required|Request permission/)
})
