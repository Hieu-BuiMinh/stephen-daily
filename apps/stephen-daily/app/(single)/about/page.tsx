import type { Metadata } from 'next'
import { about } from 'stephen-contents'
import StephenDailyAboutPageView from '@/views/about.page/pages'

export const metadata: Metadata = {
	title: `${about.title} | Stephen Daily`,
	description: about.description,
}

function StephenDailyAboutPage() {
	return <StephenDailyAboutPageView />
}

export default StephenDailyAboutPage
