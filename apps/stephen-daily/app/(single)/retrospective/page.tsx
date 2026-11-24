import type { Metadata } from 'next'
import { RetrospectivePageView } from '@/views/retrospective.page'

export const metadata: Metadata = {
	title: 'Retrospective | Stephen Daily',
	description: 'A timeline of milestones, memories, and reflections.',
}

export default function RetrospectivePage() {
	return <RetrospectivePageView />
}
