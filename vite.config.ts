import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import credentialHashes from './credential-hashes.json' with { type: 'json' }
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Only expose the exact public document approved by the owner.
const resume = 'documents/Akshat-Sharma-Resume.pdf'
const file = new URL('./public/' + resume, import.meta.url)
const approvedHash = 'bd9d49a6c3d9633e3f71ef5c6823bacec3b454eea77eecb18ae8783a5d99fa78'
const present = existsSync(file)
if (present && createHash('sha256').update(readFileSync(file)).digest('hex') !== approvedHash) {
  throw new Error('Review the replacement public resume and update its approved hash before serving it.')
}

// Vite copies public files even if the UI never links to them.
const approvedCredentials: Record<string, string> = credentialHashes
const verified = new Set<string>()
const publicDir = new URL('./public/', import.meta.url)
for (const entry of readdirSync(publicDir, { recursive: true, withFileTypes: true })) {
  if (entry.isDirectory()) continue
  const path = relative(fileURLToPath(publicDir), join(entry.parentPath, entry.name)).split(sep).join('/')
  if (path === resume || !(/^(documents|credentials)\//i.test(path) || /\.pdf$/i.test(path))) continue
  const expected = approvedCredentials[path]
  if (!expected || createHash('sha256').update(readFileSync(new URL(path, publicDir))).digest('hex') !== expected) {
    throw new Error('Unreviewed public document. Keep originals outside public and review redacted derivatives.')
  }
  verified.add(path)
}
const credentials = [...verified]
  .filter(path => path.endsWith('-redacted.pdf') && verified.has(path.replace(/\.pdf$/, '.jpg')))
  .map(path => path.slice('credentials/'.length, -'-redacted.pdf'.length))

// Discover approved image filenames at server startup and production build.
const imageDir = new URL('./public/images/projects/', import.meta.url)
const images = existsSync(imageDir)
  ? readdirSync(imageDir).filter(name => /\.(png|webp)$/i.test(name))
  : []

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.CREDENTIALS': JSON.stringify(credentials),
    'import.meta.env.PUBLIC_RESUME': JSON.stringify(present ? resume : null),
    'import.meta.env.PROJECT_IMAGES': JSON.stringify(images),
  },
})
