export async function openTerminalAndDesktop(page) {
  const goLauncher = page.locator('.gb-computer-controls-trigger')
  const remote = /^(?:Remote Workbench|远程工作台|Espace de travail distant|Remote Access|远程访问|Accès à distance)$/u
  const opener = page.getByRole('button', { name: remote })
  await opener.waitFor()
  await opener.click()
  if (await goLauncher.count()) {
    const title = /^(?:Terminal & desktop|终端与桌面|Terminal et bureau)$/u
    await page.getByRole('dialog', { name: remote })
      .getByRole('button', { name: /^(?:Standalone devices|独立设备|Appareils autonomes|Terminal & desktop|终端与桌面|Terminal et bureau)$/u }).click()
    return page.getByRole('dialog', { name: title })
  }
  return page.getByRole('dialog', { name: remote })
}
