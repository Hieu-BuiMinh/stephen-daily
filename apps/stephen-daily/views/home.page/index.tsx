import PageViewContainer from '@/components/containers/page-view-container'
import GithubContributionSection from '@/views/home.page/components/home-sections/github-contribution-section'
import HeroCarousel from '@/views/home.page/components/home-sections/heroes/hero-carousel'
import LatestArticlesSection from '@/views/home.page/components/home-sections/latest-articles-section'
import MemoriesCarousel from '@/views/home.page/components/home-sections/memories-carousel'
import { GridSeparator } from '@repo/stephen-ui/daily-components'

function StephenDailyHomePageView() {
	return (
		<PageViewContainer>
			<HeroCarousel />
			<GridSeparator className="mt-0 mb-16" />
			<MemoriesCarousel />
			<GridSeparator className="mt-16 mb-0" />
			<LatestArticlesSection />
			<GridSeparator className="mt-0" />
			<GithubContributionSection />
			<GridSeparator />
		</PageViewContainer>
	)
}

export default StephenDailyHomePageView
