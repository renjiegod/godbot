import assert from 'node:assert/strict'
import { test } from 'node:test'
import { setLang, t } from '../ui/i18n.ts'
import { formatWorkGCBytes, isWorkGCUnsupported, quarantinedItemsOf, reclaimableItemsOf, workGCSummaryOf } from '../../godbot/shared/work-gc.js'

test('work-gc shared helpers format bytes, extract quarantined items and detect old hosts', () => {
  assert.equal(formatWorkGCBytes(0), '0 B')
  assert.equal(formatWorkGCBytes(512), '512 B')
  assert.equal(formatWorkGCBytes(1536), '1.5 KB')
  assert.equal(formatWorkGCBytes(33554432), '32.0 MB')

  assert.equal(isWorkGCUnsupported({ code: 'bot/unknown', message: 'Unknown endpoint work-gc' }), true)
  assert.equal(isWorkGCUnsupported({ code: 'bot/refused', message: 'Work directory cleanup requires the profile owner.' }), false)

  const report = {
    mode: 'dry-run',
    summary: {
      totalCount: 3,
      totalBytes: 67108864,
      reclaimableCount: 2,
      reclaimableBytes: 52428800,
      coolingCount: 0,
      coolingBytes: 0,
      quarantinedCount: 1,
      quarantinedBytes: 14680064,
      activeCount: 1,
      activeBytes: 4096,
      occupiedCount: 1,
      occupiedBytes: 4096,
    },
    items: [
      { cardId: 'GB-101', status: 'reclaimable', bytes: 33554432, path: '/work/.godbot/work/GB-101' },
      { cardId: 'GB-88', status: 'reclaimable', bytes: 18874368, path: '/work/gb88-controller' },
      { cardId: 'GB-105', status: 'quarantined', bytes: 14680064, path: '/work/.godbot/work/GB-105' },
    ],
  }
  const summary = workGCSummaryOf(report)
  assert.equal(summary.reclaimableCount, 2)
  assert.equal(summary.quarantinedCount, 1)
  assert.equal(summary.activeCount, 2)
  assert.equal(reclaimableItemsOf(report).length, 2)
  assert.equal(quarantinedItemsOf(report).length, 1)
  assert.equal(quarantinedItemsOf(report)[0].cardId, 'GB-105')
})

test('work-gc copy translates in Chinese and English', () => {
  setLang('zh')
  assert.equal(t('Task work directories'), '任务临时工作目录')
  assert.equal(t('Clean up safely'), '一键安全清理')
  assert.equal(t('{count} reclaimable ({size})', { count: 2, size: '50.0 MB' }), '2 个可安全回收（50.0 MB）')
  setLang('en')
  assert.equal(t('Task work directories'), 'Task work directories')
  assert.equal(t('Clean up safely'), 'Clean up safely')
  setLang('system')
})
