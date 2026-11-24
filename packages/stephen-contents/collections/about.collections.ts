import { defineCollection, s } from 'velite'

export const about = defineCollection({
	name: 'About',
	pattern: 'articles/about/about.mdx',
	single: true,
	schema: s.object({
		title: s.string(),
		description: s.string(),
		body: s.mdx(),
	}),
})
