import { execFileSync } from 'node:child_process'
import { generateKeyPairSync } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, realpath, rm } from 'node:fs/promises'
import { release as osRelease, tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { verifyHostManifest } from './go-rewrite/host-artifact.mjs'
import { repository, saveEvidence, sha256 } from '../test/e2e/artifacts.mjs'
import { createHost, EnvironmentError, installedVersions, openBrowser, redact } from '../test/e2e/host.mjs'
import { androidCases, connectorCases, live, release, longestFirst, needsRelay, routineFiles, sideBySide, suites } from '../test/e2e/suites.mjs'
import { buildGoHost, goHostDriver } from '../test/e2e/go-host.mjs'
import { goCases as g2Cases, goSuite, goP41Cases, goP42Cases } from '../test/e2e/go-g2.mjs'
import { g3Cases, g3Suite } from '../test/e2e/go-g3.mjs'
import { p45Cases } from '../test/e2e/go-p45.mjs'
import { p44Cases, p44Suite } from '../test/e2e/go-p4-4.mjs'
import { goP43Cases, goP43Suite } from '../test/e2e/go-p43.mjs'
import { webCases, webSuite } from '../test/e2e/go-web.mjs'
import { p46Cases, p46Suite } from '../test/e2e/go-p46.mjs'

import { compareModelRequests } from '../test/e2e/compare-golden.mjs'
import { assertTrace, createTrace, readGolden, writeGolden } from '../test/e2e/golden.mjs'
import { bundledComputerBlocker, bundledComputerHostOptions, prepareBundledComputerFixture } from '../test/e2e/bundled-computer-host.mjs'

const goSuites = { g2: goSuite, g3: g3Suite, 'p4-1': Object.keys(goP41Cases), 'p4-2': Object.keys(goP42Cases), 'p4-3': goP43Suite, 'p4-4': p44Suite, 'p4-5': Object.keys(p45Cases), 'p4-6': p46Suite, web: webSuite }
const usage = 'node scripts/e2e.mjs [--host go] [--case E0|--suite release|android|live-connectors|live-routines|g2|g3|p4-1|p4-2|p4-3|p4-4|p4-5|p4-6|web] [--artifact candidate.json --go-publisher-key FILE] [--report-dir <output>]\n' +
  '  [--strict [--allow-skip <case> ... --waiver-reason <text>]] [--retries <0-3>] [--jobs <1-8>] [--replay-golden <dir> | --capture-trace]\n\n' +
  '--strict      a skipped case fails the run unless --allow-skip names it (a release verdict needs --strict)\n' +
  '--retries n   run a failed case again on the same build, up to n more times; every attempt stays in the report\n' +
  '--jobs n      run up to n cases side by side, each in its own Host (release and Go suites only; the release\n' +
  '              suite runs 4 unless --jobs or GODBOT_E2E_JOBS says otherwise, every other run one at a time)\n' +
  '--replay-golden dir  rerun cases and compare model requests against dir\n' +
  '--capture-trace      save normalized per-case observations in the new report directory\n' +
  '--host go     runs cases on the standalone Go host (default; kept for compatibility with existing callers)\n' +
  '--artifact candidate.json --go-publisher-key FILE   attest and run the signed host archive for this platform\n' +
  '--go-macos-companion DIR   run the bundled Computer Host case with the matching formal macOS companion release on an isolated Mac login\n' +
  '--go-frozen   run the unchanged frozen files of the G2 parts'

const { values } = parseArgs({ options: {
  case: { type: 'string' }, suite: { type: 'string' }, artifact: { type: 'string' }, 'go-publisher-key': { type: 'string' }, 'go-macos-companion': { type: 'string' },
  'report-dir': { type: 'string' }, help: { type: 'boolean', short: 'h' },
  strict: { type: 'boolean' }, retries: { type: 'string' }, 'allow-skip': { type: 'string', multiple: true }, 'waiver-reason': { type: 'string' },
  jobs: { type: 'string' }, 'replay-golden': { type: 'string' }, 'capture-trace': { type: 'boolean' }, host: { type: 'string' }, 'go-frozen': { type: 'boolean' },
} })

const goUpdateCase = { UPDATE: { file: 'go/UPDATE.mjs', scope: 'go-update' } }
const bundledComputerId = 'BUNDLED-COMPUTER-HOST'
const bundledComputerCaseFile = 'cases/' + bundledComputerId + '.mjs'
const goComputerCase = {
  [bundledComputerId]: { file: bundledComputerCaseFile, frozen: bundledComputerCaseFile, scope: 'full' },
  'REMOTE-COMPUTERS': { file: 'go/REMOTE-COMPUTERS.mjs', frozen: 'cases/REMOTE-COMPUTERS.mjs', scope: 'full' },
  'CONTAINER-DESKTOP-STOP': { file: 'go/CONTAINER-DESKTOP-STOP.mjs', scope: 'go-container-desktop' },
}
const phoneCases = Object.fromEntries(['PHONE', 'PHONE-PAGES'].map(id => {
  const file = 'cases/' + id + '.mjs'
  return [id, { file, frozen: file, scope: 'full' }]
}))
phoneCases['PHONE-GROUP-ROUTING'] = { file: 'go/PHONE-GROUP-ROUTING.mjs', scope: 'go-phone-group', model: 'none' }
phoneCases['PHONE-CONTROL'] = { file: 'go/PHONE-CONTROL.mjs', scope: 'go-phone-control' }
const androidGoCases = Object.fromEntries(androidCases.map(id => {
  const file = 'cases/' + id + '.mjs'
  return [id, { file, frozen: file, scope: 'full' }]
}))
const liveGoCases = Object.fromEntries(live.map(id => {
  const file = connectorCases.includes(id) ? 'live-connectors.mjs' : (routineFiles[id] ?? 'cases/' + id + '.mjs')
  return [id, { file, frozen: file, scope: 'full' }]
}))
const goCases = values.suite === 'g2' ? g2Cases : {
  ...g2Cases, ...goP41Cases, ...goP42Cases, ...g3Cases, ...goP43Cases, ...p45Cases, ...p44Cases, ...p46Cases,
  ...webCases, ...phoneCases, ...androidGoCases, ...liveGoCases, ...goUpdateCase, ...goComputerCase,
}
const isReleaseSuite = !values.case && (values.suite ?? 'release') === 'release'
if (isReleaseSuite) {
  for (const id of release) {
    const entry = goCases[id]
    const useGoFile = entry?.scope === 'go-update' || id === 'REMOTE-COMPUTERS'
    const file = useGoFile ? entry.file : entry?.frozen ?? 'cases/' + id + '.mjs'
    const reason = !entry && 'The scenario has no Go host registration'
    goCases[id] = { ...entry, file, frozen: entry?.frozen ?? file, scope: 'full', ...(reason ? { reason } : {}) }
  }
}
if (values.help) {
  console.log(usage)
} else {
  if (values.case && values.suite) throw new Error('Select a case or a suite')
  if (values.host !== undefined && values.host !== 'go') throw new Error('Only the standalone Go host (--host go) is supported')
  const goArtifact = values.artifact
  if (Boolean(goArtifact) !== Boolean(values['go-publisher-key'])) {
    throw new Error('--artifact candidate.json needs --go-publisher-key FILE')
  }
  const suiteName = values.case ? null : values.suite ?? 'release'
  const validSuites = new Set(['release', 'android', 'live-connectors', 'live-routines', ...Object.keys(goSuites)])
  if ((values.case && !Object.hasOwn(goCases, values.case)) || (values.suite && !validSuites.has(values.suite))) {
    throw new Error('Unknown case or suite. Supported suites: ' + [...validSuites].join(', '))
  }
  const cases = values.case ? [values.case]
    : suiteName === 'android' ? androidCases
      : Object.hasOwn(goSuites, suiteName) ? goSuites[suiteName]
        : suites[suiteName]
  // Only opt-in Android cases may install the in-tree APK on a test emulator.
  if (suiteName === 'android' || androidCases.includes(values.case)) process.env.GODBOT_ANDROID_E2E ??= join(repository, 'app')
  const goBundledComputer = cases.includes(bundledComputerId)
  const companionDirectory = values['go-macos-companion']
  if (companionDirectory !== undefined && (!goBundledComputer || !goArtifact || !companionDirectory.trim())) {
    throw new Error('--go-macos-companion needs a Go host candidate archive and a run that includes BUNDLED-COMPUTER-HOST')
  }
  const companionBlocker = goBundledComputer && bundledComputerBlocker({ platform: process.platform, arch: process.arch,
    uid: process.getuid?.(), releaseDirectory: companionDirectory, hostManifest: goArtifact })
  const retries = values.retries === undefined ? 0 : Number(values.retries)
  if (!Number.isInteger(retries) || retries < 0 || retries > 3) throw new Error('--retries takes a whole number from 0 to 3')
  // Side by side only where every case is its own Host; GODBOT_E2E_JOBS changes the
  // release suite's default (1 runs it one case at a time again).
  const parallel = suiteName !== null && (sideBySide.has(suiteName) || Object.hasOwn(goSuites, suiteName))
  const jobsText = values.jobs ?? (suiteName === 'release' ? process.env.GODBOT_E2E_JOBS || undefined : undefined)
  const jobs = jobsText === undefined ? (suiteName === 'release' ? 4 : 1) : Number(jobsText)
  if (!Number.isInteger(jobs) || jobs < 1 || jobs > 8) throw new Error('--jobs takes a whole number from 1 to 8')
  if (jobs > 1 && !parallel) throw new Error('--jobs: only the release and Go suites run cases side by side; live cases share real accounts and devices')
  const allowSkip = [...new Set(values['allow-skip'] ?? [])]
  const waiverReason = values['waiver-reason']?.trim() ?? ''
  if (allowSkip.length && !values.strict) throw new Error('--allow-skip only applies with --strict')
  if (allowSkip.length && !waiverReason) throw new Error('--allow-skip needs --waiver-reason saying why the case may be skipped')
  for (const id of allowSkip) if (!cases.includes(id)) throw new Error('--allow-skip names a case this run does not include: ' + id)
  const reportDir = values['report-dir'] ? resolve(values['report-dir']) : await mkdtemp(join(tmpdir(), 'godbot-e2e-report-'))
  const replayGoldenDir = values['replay-golden'] && resolve(values['replay-golden'])
  const traceOnly = values['capture-trace'] === true
  if (replayGoldenDir && traceOnly) throw new Error('Select one trace mode')
  const tracing = Boolean(replayGoldenDir || traceOnly)
  if (tracing) {
    if (cases.some(id => !release.includes(id) && !goCases[id])) {
      throw new Error('Trace capture needs registered release or Go cases')
    }
    if (existsSync(join(reportDir, 'report.json'))) throw new Error('Use a new report directory to preserve the earlier evidence')
  }
  await mkdir(reportDir, { recursive: true, mode: 0o700 })
  const strictRelease = suiteName === 'release' && values.strict === true
  const expected = replayGoldenDir ? new Map(await Promise.all(cases.filter(id => !goCases[id].reason && !(id === bundledComputerId && companionBlocker))
    .map(async id => [id, await readGolden(replayGoldenDir, id)]))) : null
  const temp = await mkdtemp(join(tmpdir(), 'godbot-e2e-'))
  // LaunchAgent labels and long socket paths are hashed from the canonical directory in Go.
  const scratch = goBundledComputer && !companionBlocker ? await realpath(temp) : temp
  const report = { startedAt: new Date().toISOString(), revision: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repository, encoding: 'utf8' }).trim(),
    platform: process.platform + '-' + process.arch, versions: installedVersions(), host: 'go', cases: cases.map(id => ({ id, status: 'not-run', evidence: [],
      scope: values['go-frozen'] ? 'frozen-probe' : goCases[id].scope, frozen: goCases[id].frozen, ...(goCases[id].rest?.length ? { rest: goCases[id].rest } : {}) })),
    suite: suiteName, ...(tracing ? { golden: { mode: expected ? 'replay' : 'capture' } } : {}), ...(strictRelease ? { checkpointVersion: 1, osRelease: osRelease() } : {}), strict: values.strict === true, retries, jobs, waived: allowSkip.map(id => ({ id, reason: waiverReason })),
    level: cases.some(id => androidCases.includes(id)) ? 'packaged Android app / emulator / relay / Go host / fixture models'
      : 'Go host (godbot serve --writable) / browser / fixture models' }
  if (process.env.GODBOT_RELAY_BIN) {
    let version = null
    try { version = execFileSync(process.env.GODBOT_RELAY_BIN, ['version'], { encoding: 'utf8', timeout: 10_000 }).trim() } catch { /* reported as unknown */ }
    report.relay = { version }
    if (strictRelease && existsSync(process.env.GODBOT_RELAY_BIN)) report.relay.sha256 = sha256(await readFile(process.env.GODBOT_RELAY_BIN))
  }
  // Cases side by side all report here: one write at a time, each of the report as it
  // stands then, so the file on disk never goes back to an older state.
  let saving = Promise.resolve()
  const save = () => (saving = saving.catch(() => {}).then(() => saveEvidence(reportDir, 'report.json', report)))
  await save()
  let browser
  let interrupted = false
  const interrupt = () => {
    interrupted = true
    process.off('SIGINT', interrupt)
    process.off('SIGTERM', interrupt)
  }
  if (strictRelease) {
    process.on('SIGINT', interrupt)
    process.on('SIGTERM', interrupt)
  }
  try {
    const updatePublisher = cases.includes('UPDATE') ? generateKeyPairSync('ed25519') : undefined
    const publisherKey = updatePublisher?.publicKey.export({ type: 'spki', format: 'der' }).subarray(-32).toString('base64')
    const buildIdentity = artifact => ({ sha256: artifact.sha256, buildId: artifact.buildId, version: artifact.version,
      clientSha256: artifact.clientSha256, ...(artifact.archiveSha256 ? { archiveSha256: artifact.archiveSha256, manifestSha256: artifact.manifestSha256 } : {}) })
    let candidate, updateFixture, companion, companionFailure
    if (goArtifact) {
      const platform = process.platform + '-' + (process.arch === 'x64' ? 'amd64' : process.arch)
      const trustedPublisher = await readFile(values['go-publisher-key'], 'utf8')
      const destination = await mkdtemp(join(scratch, 'verified-host-'))
      const verified = await verifyHostManifest(resolve(goArtifact), trustedPublisher, { destination, platform })
      if (verified.manifest.commit !== report.revision) throw new Error('Go host candidate commit differs from this test checkout')
      candidate = verified.artifact
      if (goBundledComputer && !companionBlocker) {
        try {
          companion = await prepareBundledComputerFixture({ scratch, releaseDirectory: resolve(companionDirectory),
            hostManifest: resolve(goArtifact), publisherKey: trustedPublisher, artifact: candidate })
          report.goMacosCompanion = companion.proof
        } catch (error) {
          companionFailure = redact(error.message)
        }
      }
      if (updatePublisher) {
        updateFixture = await buildGoHost(scratch, { publisherKey })
        report.goUpdateFixture = { ...buildIdentity(updateFixture), sourceCommit: report.revision, purpose: 'temporary-publisher-update' }
      }
    } else {
      candidate = await buildGoHost(scratch, { publisherKey })
    }
    report.goBuild = buildIdentity(candidate)
    if (!goBundledComputer || companion || cases.length > 1) {
      const launch = await openBrowser()
      browser = launch.browser
      report.browser = { engine: browser.browserType().name(), version: browser.version(), source: launch.source }
      console.log('Browser: ' + report.browser.engine + ' ' + report.browser.version + ' (' + launch.source + ')')
    }
    await save()

    // One run of a scenario. Each attempt gets its own evidence folder: the first
    // keeps the case's name, a retry adds .attempt-<n>, so a failure is never
    // overwritten by the rerun that followed it.
    const attempt = async (row, file, number) => {
      const { id } = row
      const dir = join(reportDir, number === 1 ? id : id + '.attempt-' + number)
      await mkdir(dir, { recursive: true })
      const evidence = []
      const record = { attempt: number, status: 'not-run', startedAt: new Date().toISOString() }
      row.attempts.push(record)
      row.evidence = evidence
      const note = (event, detail) => evidence.push({ event, time: new Date().toISOString(), ...detail })
      const hosts = []
      const trace = tracing ? createTrace(id, scratch) : undefined
      try {
        console.log('Running ' + id + (number > 1 ? ' (attempt ' + number + ')' : ''))
        const check = (await import(file)).default
        if (typeof check !== 'function') throw new Error('Missing case implementation')
        const own = await mkdtemp(join(scratch, 'case-' + id + '-'))
        const scenarioCandidate = id === 'UPDATE' && updateFixture ? updateFixture : candidate
        if (goArtifact) record.goBuild = { ...buildIdentity(scenarioCandidate),
          source: scenarioCandidate === candidate ? 'signed-archive' : 'temporary-publisher-update' }
        const makeHost = async (options = {}) => {
          if (goBundledComputer && id === bundledComputerId) options = bundledComputerHostOptions(options, own, companion.directory)
          if (id === 'E11') options = { ...options, shareListen: true }
          const host = await createHost({ scratch, browser, reportDir: dir, note, trace: trace?.host() }, options, goHostDriver)
          hosts.push(host)
          return host
        }
        await check({ makeHost, candidate: scenarioCandidate, reportDir: dir, scratch: own, note, scenario: id, updatePublisher, publisherKey })
        if (!evidence.some(item => item.event === 'started' && item.buildId === scenarioCandidate.buildId &&
          item.clientSha256 === scenarioCandidate.clientSha256 && (!scenarioCandidate.archiveSha256 || item.binarySha256 === scenarioCandidate.sha256))) {
          throw new Error('Scenario did not load the candidate Host and browser client')
        }
        record.status = 'passed'
      } catch (error) {
        record.status = interrupted ? 'interrupted' : error instanceof EnvironmentError ? 'environment-failure' : 'failed'
        record.reason = redact(error.stack ?? error)
        console.error(id + ': ' + record.reason)
        for (const [index, host] of hosts.entries()) await host.capture('failure-' + index).catch(() => {})
      } finally {
        for (const host of hosts.reverse()) {
          try { await host.close() } catch (error) { record.status = interrupted ? 'interrupted' : 'environment-failure'; record.cleanupError = redact(error.message) }
        }
        if (trace) {
          try {
            const tape = await trace.finish()
            await writeGolden(dir, 'trace', tape)
            record.golden = { observations: tape.entries.length, file: relative(reportDir, join(dir, 'trace.json.gz')) }
            if (record.status === 'passed') {
              assertTrace(tape, { fresh: true })
              if (expected) {
                const modelMode = goCases[id].model ?? (goCases[id].scope === 'full' ? 'full' : 'prefix')
                if (modelMode === 'none') record.golden.compared = 'none: ' + goCases[id].modelReason
                const differences = modelMode === 'none' ? [] : compareModelRequests(expected.get(id), tape, { mode: modelMode })
                record.golden.model = modelMode
                record.golden.matched = modelMode === 'none' ? null : differences.length === 0
                if (differences.length) {
                  await saveEvidence(dir, 'golden-diff.json', differences)
                  throw new Error('Mismatch in ' + differences.map(diff => diff.section).join(', '))
                }
              }
            }
          } catch (error) {
            if (record.status === 'passed') record.status = 'failed'
            record.goldenError = redact(error.message)
            console.error(id + ' golden: ' + record.goldenError)
          }
        }
        record.endedAt = new Date().toISOString()
        row.status = record.status
        delete row.reason
        delete row.cleanupError
        if (record.reason) row.reason = record.reason
        if (record.cleanupError) row.cleanupError = record.cleanupError
        if (record.goldenError && !row.reason) row.reason = record.goldenError
        if (row.attempts.length > 1) row.flaky = row.status === 'passed'
        console.log(id + ' ' + row.status + (number > 1 ? ' (attempt ' + number + ')' : ''))
        await save()
      }
    }

    // A case with all its attempts: they run one after another on the same worker.
    const runCase = async row => {
      const { id } = row
      const scenarioFile = values['go-frozen'] ? goCases[id].frozen ?? goCases[id].file : goCases[id].file
      const file = new URL('../test/e2e/' + scenarioFile, import.meta.url)
      const skip = goBundledComputer && id === bundledComputerId && companionBlocker ? { status: 'not-run', reason: companionBlocker }
        : goBundledComputer && id === bundledComputerId && companionFailure !== undefined ? { status: 'environment-failure', reason: 'Could not verify the macOS companion: ' + companionFailure }
        : goCases[id].reason ? { status: 'not-run', reason: goCases[id].reason }
        : !existsSync(file) ? { status: 'not-run', reason: 'Scenario has no implementation' }
        : id === 'BUNDLED-COMPUTER-HOST' && (process.platform !== 'darwin' || process.arch !== 'arm64') ? { status: 'skipped', reason: 'The bundled host E2E requires an Apple silicon Mac' }
        : needsRelay(id) && !process.env.GODBOT_RELAY_BIN ? { status: 'skipped', reason: 'Set GODBOT_RELAY_BIN to a godbot-relay binary to run ' + id }
        : null
      if (skip) {
        row.status = skip.status
        row.reason = skip.reason
        console.log(skip.reason)
        console.log(id + ' ' + row.status)
        await save()
        return
      }
      row.attempts = []
      for (let number = 1; ; number++) {
        await attempt(row, file, number)
        if (interrupted || row.status === 'passed' || number > retries) break
        console.log('Running ' + id + ' again on the same build (' + (number + 1) + ' of ' + (retries + 1) + ')')
      }
    }

    const pending = report.cases
    const queue = [...longestFirst.map(id => pending.find(row => row.id === id)).filter(Boolean), ...pending.filter(row => !longestFirst.includes(row.id))]
    let broken
    const worker = async () => {
      while (!interrupted && !broken && queue.length) {
        try { await runCase(queue.shift()) } catch (error) { broken ??= error }
      }
    }
    if (jobs > 1) console.log('Running up to ' + jobs + ' cases side by side')
    await Promise.all(Array.from({ length: Math.max(1, Math.min(jobs, queue.length)) }, worker))
    if (broken) throw broken
  } catch (error) {
    report.environmentFailure = redact(error.stack ?? error)
    for (const row of report.cases) if (row.status === 'not-run' && !row.reason) row.reason = 'Setup failed before this scenario could run'
    console.error(report.environmentFailure)
  } finally {
    await browser?.close()
    await rm(scratch, { recursive: true, force: true })
    report.endedAt = new Date().toISOString()
    const waived = new Set(report.waived.map(item => item.id))
    const blocking = report.cases.filter(row => row.status !== 'passed' && !(row.status === 'skipped' && (!report.strict || waived.has(row.id))))
    report.result = interrupted ? 'interrupted' : report.environmentFailure || blocking.length || report.cases.length !== cases.length ? 'failed' : 'passed'
    await save()
    const count = status => report.cases.filter(row => row.status === status).length
    console.log('Godbot E2E: ' + report.result + ' (' + count('passed') + ' passed, ' + count('failed') + ' failed, ' +
      count('environment-failure') + ' environment failures, ' + count('skipped') + ' skipped, ' + count('not-run') + ' not run)' + (report.strict ? ', strict' : ''))
    const flaky = report.cases.filter(row => row.flaky).map(row => row.id)
    if (flaky.length) console.log('Passed only on a later attempt: ' + flaky.join(', '))
    if (blocking.length) console.log('Not passed: ' + blocking.map(row => row.id + ' ' + row.status).join(', '))
    if (!report.strict && count('skipped')) console.log('Skipped cases do not fail a run without --strict; this report is not a release verdict')
    console.log('Godbot E2E report: ' + join(reportDir, 'report.json'))
    if (strictRelease) {
      process.off('SIGINT', interrupt)
      process.off('SIGTERM', interrupt)
    }
    if (report.result !== 'passed') process.exitCode = interrupted ? 130 : 1
  }
}
