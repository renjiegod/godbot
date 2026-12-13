export async function createRemoteWorkItem(remote, title) {
  const board = remote.locator('.wb-shell[data-embedded]')
  await board.getByRole('button', { name: /^(New work item|新建工作项)$/u }).click()
  const editor = board.locator('.wb-detail .wb-editor')
  await editor.getByLabel(/^(Title|标题)$/u).fill(title)
  await editor.locator('button[type="submit"]').click()
  const card = board.locator('.wb-card[data-work-id]').filter({ hasText: title })
  await card.waitFor()
  return card
}
