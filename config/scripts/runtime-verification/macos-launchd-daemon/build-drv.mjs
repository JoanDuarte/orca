import { join } from 'node:path'
import { build } from 'esbuild'
await build({ entryPoints: [join(import.meta.dirname, 'one-launch.ts')], outfile: process.argv[2], bundle: true, minify: true, keepNames: true, platform: 'node', format: 'cjs', external: ['electron'], logLevel: 'error' })
