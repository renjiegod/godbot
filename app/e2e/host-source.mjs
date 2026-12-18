// An explicit override lets compatibility tests run against an older desktop.
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const hostSource = resolve(process.env.GODBOT_SRC || fileURLToPath(new URL('../../', import.meta.url)))
