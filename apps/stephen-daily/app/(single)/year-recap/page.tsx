import type { Metadata } from 'next'
import { YearRecapPageView } from '@/views/year-recap.page'

export const metadata: Metadata = {
	title: 'Year in Review | Stephen Daily',
	description: 'Annual reflections on the moments and milestones that shaped each year.',
}

export default function YearRecapPage() {
	return <YearRecapPageView />
}
