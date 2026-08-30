import { expect, test } from 'vitest'
import {
	getPublicSiteMode,
	isPersonalDisabledPath,
} from './public-site-mode.ts'

test('personal site mode hides upstream public surfaces while retaining product and protocol routes', () => {
	expect(getPublicSiteMode({})).toBe('full')
	expect(getPublicSiteMode({ PUBLIC_SITE_MODE: 'personal' })).toBe('personal')
	expect(getPublicSiteMode({ PUBLIC_SITE_MODE: 'unexpected' })).toBe('full')

	for (const path of [
		'/blog',
		'/blog/every-install-is-a-fork',
		'/community',
		'/@kentcdodds',
		'/profiles/kentcdodds.json',
		'/pricing',
		'/sitemap.xml',
	]) {
		expect(isPersonalDisabledPath(path)).toBe(true)
	}

	for (const path of [
		'/',
		'/login',
		'/signup',
		'/guides',
		'/account',
		'/mcp',
		'/oauth/authorize',
		'/.well-known/mcp/server-card.json',
		'/health',
	]) {
		expect(isPersonalDisabledPath(path)).toBe(false)
	}
})
