export const publicSiteModes = ['full', 'personal'] as const

export type PublicSiteMode = (typeof publicSiteModes)[number]

export function getPublicSiteMode(env: {
	PUBLIC_SITE_MODE?: unknown
}): PublicSiteMode {
	return env.PUBLIC_SITE_MODE === 'personal' ? 'personal' : 'full'
}

const personalDisabledExactPaths = new Set([
	'/code-runs.json',
	'/discord',
	'/discord.json',
	'/pricing',
	'/privacy',
	'/sitemap.xml',
	'/terms',
	'/timeline',
	'/timeline.json',
	'/waiting-list',
	'/.well-known/security.txt',
])

const personalDisabledPathPrefixes = [
	'/blog',
	'/community',
	'/og',
	'/profiles',
] as const

/**
 * Personal installs keep authentication, guides, MCP/OAuth discovery, health,
 * and authenticated product routes while hiding upstream public/commercial
 * surfaces. Webhook and package-app requests are dispatched before this app
 * route guard, so their `/@…` paths never reach this predicate.
 */
export function isPersonalDisabledPath(pathname: string): boolean {
	if (personalDisabledExactPaths.has(pathname)) return true
	if (pathname.startsWith('/@')) return true
	return personalDisabledPathPrefixes.some(
		(prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
	)
}
