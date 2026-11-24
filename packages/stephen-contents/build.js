import { fileURLToPath } from 'node:url'
import { build } from 'velite'

export function buildContent(watch = false) {
	// Velite starts watching only after the initial build succeeds.
	return build({ config: fileURLToPath(new URL('./velite.config.ts', import.meta.url)), watch, strict: !watch })
}
