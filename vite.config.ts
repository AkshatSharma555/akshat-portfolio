import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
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

export default defineConfig({
  plugins: [react()],
  define: { 'import.meta.env.PUBLIC_RESUME': JSON.stringify(present ? resume : null) },
})
