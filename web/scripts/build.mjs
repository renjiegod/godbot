import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import manifest from '../package.json' with { type: 'json' }
import { webIconFile, webIconPngFile } from '../../src/client/assets/icons.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const webDir = path.resolve(__dirname, '..')
const repoRoot = path.resolve(webDir, '..')
const outDir = path.join(repoRoot, 'internal', 'httpapi', 'web')
const eagerLocalePacks = path.join(repoRoot, 'src', 'client', 'team-ui', 'locales', 'packs.js')
const lazyLocalePacks = path.join(webDir, 'src', 'locale-packs.js')

// Resolving aliases starts at absWorkingDir, even for imports in the shared client.
const webPackages = Object.fromEntries(Object.keys(manifest.dependencies).map(name => [name, name]))

const standaloneLocalePlugin = {
  name: 'godbot-standalone-lazy-locales',
  setup(pluginBuild) {
    pluginBuild.onResolve({ filter: /^\.\/locales\/packs\.js$/ }, (args) => {
      const resolved = path.resolve(args.resolveDir, args.path)
      if (resolved === eagerLocalePacks) {
        return { path: lazyLocalePacks }
      }
      return null
    })
  },
}

export async function buildStandaloneWeb({ targetOutDir = outDir } = {}) {
  const assetsDir = path.join(targetOutDir, 'assets')
  const browser = await build({
    absWorkingDir: webDir,
    entryPoints: { app: path.join(webDir, 'src', 'main.js') },
    outdir: assetsDir,
    entryNames: '[name]',
    chunkNames: 'chunks/[name]-[hash]',
    alias: webPackages,
    bundle: true,
    splitting: true,
    conditions: ['godbot-standalone'],
    format: 'esm',
    platform: 'browser',
    target: ['es2022'],
    metafile: true,
    minify: true,
    write: false,
    loader: { '.css': 'text' },
    plugins: [standaloneLocalePlugin],
    define: {
      'process.env.NODE_ENV': '"production"',
    },
  })
  const legacy = Object.keys(browser.metafile.inputs).filter(file =>
    file.startsWith('../src/host/') || file.startsWith('../node_modules/') ||
    file.includes('/@deepseek-ai/') || file === '../package.json')
  if (legacy.length) throw new Error(`Standalone Web includes legacy DSH inputs: ${legacy.join(', ')}`)

  // A separate entry keeps Mermaid out of the main thread and normal chats.
  const notices = ['LICENSE', 'THIRD_PARTY_NOTICES'].map(file =>
    readFileSync(path.join(webDir, 'node_modules', 'mermaid', file), 'utf8')).join('\n')
  const diagram = await build({
    entryPoints: [path.join(webDir, 'src', 'mermaid-worker.js')],
    outfile: path.join(assetsDir, 'mermaid-worker.js'),
    banner: { js: '/*!\n' + notices + '*/' },
    bundle: true,
    minify: true,
    target: 'es2022',
    // Keep literal tabs and newlines escaped in the checked-in parser tables.
    supported: { 'template-literal': false },
    write: false,
  })

  const styles = await build({
    entryPoints: [path.join(webDir, 'src', 'shell', 'shell.css')],
    outfile: path.join(assetsDir, 'app.css'),
    bundle: true,
    minify: true,
    write: false,
  })

  rmSync(assetsDir, { recursive: true, force: true })
  mkdirSync(assetsDir, { recursive: true })
  const jsFiles = []
  for (const output of [...browser.outputFiles, ...diagram.outputFiles, ...styles.outputFiles]) {
    mkdirSync(path.dirname(output.path), { recursive: true })
    writeFileSync(output.path, output.contents)
    const rel = path.relative(targetOutDir, output.path).split(path.sep).join('/')
    if (rel !== 'assets/app.js' && rel !== 'assets/app.css') jsFiles.push(rel)
  }
  jsFiles.sort()
  const iconFiles = [webIconFile, webIconPngFile]
  for (const file of iconFiles) {
    copyFileSync(path.join(repoRoot, 'src', 'client', 'assets', file), path.join(assetsDir, file))
  }

  const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Godbot</title>
  <link rel="icon" type="image/svg+xml" href="./assets/${webIconFile}">
  <link rel="icon" type="image/png" href="./assets/${webIconPngFile}">
  <script>(function(){try{var p=localStorage.getItem('godbot.web.color-scheme.v1');var d=p==='dark'||(p!=='light'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.setAttribute('data-gb-boot-theme','dark');document.documentElement.style.colorScheme='dark';}}catch(e){}})();</script>
  <link rel="stylesheet" href="./assets/app.css">
</head>
<body>
  <div id="root"><div class="gb-lt-boot" data-loading-transition="boot" role="status" aria-live="polite" aria-busy="true"><div class="gb-lt-boot-card"><div class="gb-lt-emblem" aria-hidden="true"><span class="gb-lt-emblem-ring"></span><img class="gb-lt-emblem-icon" src="./assets/${webIconFile}" width="40" height="40" alt=""></div><p class="gb-lt-boot-title">Godbot</p><p class="gb-lt-boot-label">正在连接 Godbot…</p><div class="gb-lt-progress" aria-hidden="true"><span class="gb-lt-progress-bar"></span></div></div></div></div>
  <script type="module" src="./assets/app.js"></script>
</body>
</html>
`
  writeFileSync(path.join(targetOutDir, 'index.html'), html, 'utf8')

  const files = [
    'index.html',
    'assets/app.js',
    'assets/app.css',
    ...iconFiles.map(file => `assets/${file}`),
    ...jsFiles,
  ]
  const manifest = files.map((rel) => {
    const bytes = readFileSync(path.join(targetOutDir, rel))
    const sha256 = createHash('sha256').update(bytes).digest('hex')
    return { path: rel, bytes: bytes.length, sha256 }
  })
  return { outDir: targetOutDir, files: manifest }
}

if (path.resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  const result = await buildStandaloneWeb()
  for (const item of result.files) {
    console.log(`${item.path}\t${item.bytes}\t${item.sha256.slice(0, 12)}`)
  }
}
