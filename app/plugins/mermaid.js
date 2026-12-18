// The renderer is part of the signed APK. No CDN or device file access.
const { withDangerousMod } = require('expo/config-plugins')
const { mkdir, copyFile } = require('node:fs/promises')
const { join } = require('node:path')

module.exports = config => withDangerousMod(config, ['android', async cfg => {
  const dest = join(cfg.modRequest.platformProjectRoot, 'app/src/main/assets/mermaid')
  await mkdir(dest, { recursive: true })
  for (const file of ['src/screens/chat/mermaid.html', 'src/screens/chat/mermaid-render.js',
    'node_modules/mermaid/dist/mermaid.min.js', 'node_modules/mermaid/LICENSE', 'node_modules/mermaid/THIRD_PARTY_NOTICES']) {
    await copyFile(join(cfg.modRequest.projectRoot, file), join(dest, file.split('/').pop()))
  }
  return cfg
}])
