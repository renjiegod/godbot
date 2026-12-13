import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const sha256 = data => createHash('sha256').update(data).digest('hex')

function normalizeLinkeditPadding(data, signedLength) {
  const headerSize = 32
  if (data.length < headerSize || data.readUInt32LE(0) !== 0xfeedfacf) return false
  const cpu = data.readUInt32LE(4)
  const pageSize = cpu === 0x0100000c ? 16_384n
    : cpu === 0x01000007 ? 4_096n : null
  const commandsEnd = headerSize + data.readUInt32LE(20)
  if (!pageSize || commandsEnd > data.length || signedLength <= data.length) return false

  for (let offset = headerSize; offset + 8 <= commandsEnd;) {
    const command = data.readUInt32LE(offset)
    const size = data.readUInt32LE(offset + 4)
    if (size < 8 || offset + size > commandsEnd) return false
    if (command === 0x19 && size === 72 &&
        data.toString('latin1', offset + 8, offset + 24) === '__LINKEDIT\0\0\0\0\0\0') {
      const fileOffset = data.readBigUInt64LE(offset + 40)
      const fileSize = data.readBigUInt64LE(offset + 48)
      if (fileOffset < BigInt(commandsEnd) || fileOffset + fileSize !== BigInt(data.length)) return false
      const roundToPage = length => ((length + pageSize - 1n) / pageSize) * pageSize
      const unsignedSize = roundToPage(fileSize)
      const signedSize = roundToPage(BigInt(signedLength) - fileOffset)
      const vmSize = data.readBigUInt64LE(offset + 32)
      if (vmSize !== unsignedSize && vmSize !== signedSize) return false
      data.writeBigUInt64LE(unsignedSize, offset + 32)
      return true
    }
    offset += size
  }
  return false
}

/** Compare executable bytes after removing the signatures and any signature page padding. */
export async function sameUnsignedMacBinary(first, second) {
  const scratch = await mkdtemp(join(tmpdir(), 'godbot-compare-code-'))
  try {
    const normal = []
    for (const [index, data] of [first, second].entries()) {
      const temporary = join(scratch, String(index))
      await writeFile(temporary, data, { flag: 'wx', mode: 0o700 })
      try {
        execFileSync('/usr/bin/codesign', ['--remove-signature', '--', temporary], { stdio: 'pipe', timeout: 15_000 })
      } catch {
        throw new Error('Could not normalize the verified macOS executable')
      }
      normal.push(await readFile(temporary))
    }
    // codesign can retain a larger __LINKEDIT virtual size when the signature crossed
    // a page boundary. Keep comparing every other byte, including the segment's file size.
    if (!normal[0].equals(normal[1]) &&
        (!normalizeLinkeditPadding(normal[0], first.length) ||
         !normalizeLinkeditPadding(normal[1], second.length) || !normal[0].equals(normal[1]))) {
      throw new Error('The two macOS executables are different builds')
    }
    return sha256(normal[0])
  } finally {
    await rm(scratch, { recursive: true, force: true })
  }
}
