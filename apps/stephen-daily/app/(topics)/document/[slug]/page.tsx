import { notFound, redirect } from 'next/navigation'
import { documents } from '@/views/document.page/data'
import { getPostHref } from '@/views/topics.page/data'

export function generateStaticParams() {
	return documents.map(({ slug }) => ({ slug }))
}

export default async function DocumentPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params
	const first = documents.find((document) => document.slug === slug)?.posts[0]
	if (!first) notFound()

	redirect(getPostHref(first))
}
