import assert from 'node:assert/strict'
import { test } from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ABOUT_CSS, RestartDshButton } from '../../src/client/team-ui/about.js'
import { SIDEBAR_CSS, UpdateNotice } from '../../src/client/team-ui/sidebar.js'

const noopActions = {
  installUpdate: async () => {},
  installDshUpdate: async () => {},
  restartDsh: async () => {},
  cancelDshRestart: async () => {},
  openAppUpdates: async () => {},
}

const longNotes = '电脑与 Android 现在共用 Bot 详情。可在远程工作台查看和管理获授权的 Bot，同账号连接和邀请连接均可单独授权。Android 可从长按菜单或聊天工具打开详情，切换 Agent、管理权限、技能和工作目录，复制 Bot 或找回已隐藏的 Bot。连接旧版电脑时会提示升级。'

test('wide UpdateNotice keeps the sidebar banner compact without inline release notes or work lists', () => {
  const update = {
    source: 'archive',
    available: true,
    phase: 'ready',
    mode: 'auto',
    current: '2.0.18',
    latest: '2.0.19',
    notes: longNotes,
    canRestartDsh: true,
    canInterruptRestart: true,
    restart: {
      work: [{ sessionId: 'main', bot: 'Godbot', kind: 'turns' }],
    },
  }
  const html = renderToStaticMarkup(React.createElement(UpdateNotice, {
    wide: true,
    useUpdate: selector => selector(update),
    actions: noopActions,
    dismissedUpdate: null,
    dismissUpdate: () => {},
  }))

  assert.match(html, /class="bt-update-banner"/)
  assert.match(html, /class="bt-update-summary">Godbot 2\.0\.19/)
  assert.doesNotMatch(html, /bt-update-changes/, 'release notes stay out of the inline sidebar banner')
  assert.doesNotMatch(html, /<ul\b/, 'sidebar banner omits bulky multi-line lists')
  assert.match(html, /bt-restart-compact/)
  assert.match(html, /Godbot · /)
  assert.match(html, /bt-restart-interrupt/)
})

test('compact RestartDshButton summarizes multiple running tasks and waiting states concisely', () => {
  const multiBusy = {
    source: 'archive',
    mode: 'notify',
    canRestartDsh: true,
    canInterruptRestart: true,
    restart: {
      work: [
        { sessionId: 'a', bot: 'Godbot', kind: 'turns', turn: 2 },
        { sessionId: 'b', bot: 'Reviewer', kind: 'background', count: 2 },
      ],
    },
  }
  const compactHtml = renderToStaticMarkup(React.createElement(RestartDshButton, {
    update: multiBusy,
    actions: noopActions,
    className: 'bt-update-go',
    compact: true,
  }))
  assert.doesNotMatch(compactHtml, /<ul\b/)
  assert.match(compactHtml, /bt-restart-compact-status/)
  assert.match(compactHtml, /2 running|2 项进行中/)
  assert.match(compactHtml, /Restart when work finishes|任务结束后重启/)
  assert.match(compactHtml, /Interrupt work and restart now|立即中断并重启/)

  const fullHtml = renderToStaticMarkup(React.createElement(RestartDshButton, {
    update: multiBusy,
    actions: noopActions,
    className: 'bt-update-go',
  }))
  assert.match(fullHtml, /<ul\b/)
  assert.match(fullHtml, /Godbot/)
  assert.match(fullHtml, /Reviewer/)

  const waitingHtml = renderToStaticMarkup(React.createElement(RestartDshButton, {
    update: { ...multiBusy, restart: { ...multiBusy.restart, phase: 'waiting' } },
    actions: noopActions,
    className: 'bt-update-go',
    compact: true,
  }))
  assert.match(waitingHtml, /data-waiting=""/)
  assert.match(waitingHtml, /Cancel scheduled restart|取消计划重启/)
  assert.match(waitingHtml, /Interrupt work and restart now|立即中断并重启/)
})

test('UpdateNotice and RestartDshButton CSS enforce compact clipping and single-line truncation', () => {
  assert.match(SIDEBAR_CSS, /\.bt-update-banner\{[^}]*overflow:hidden/)
  assert.match(SIDEBAR_CSS, /\.bt-update-summary\{[^}]*text-overflow:ellipsis/)
  assert.match(ABOUT_CSS, /\.bt-restart-compact-text\{[^}]*text-overflow:ellipsis/)
})
