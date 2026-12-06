export function TimelineIntro({ years }: { years: string[] }) {
	return (
		<section className="min-w-0 border-b py-6 lg:sticky lg:top-0 lg:flex lg:min-h-svh lg:items-center lg:self-start lg:border-0 lg:pr-24">
			<div className="w-full max-w-sm">
				<h1 className="font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
					Looking Back
				</h1>
				<p className="mt-3 font-sans text-lg leading-snug font-medium text-foreground sm:text-xl">
					Every step tells a story.
				</p>
				<p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
					Milestones and memories from my life, organized by year.
				</p>
				<nav aria-label="Jump to year" className="mt-5 border-t border-border pt-3">
					<ul className="flex flex-wrap gap-x-4 gap-y-1">
						{years.map((year) => (
							<li key={year}>
								<a
									href={`#year-${year}`}
									className="inline-block py-1 font-sans text-sm font-medium text-brand-text underline decoration-brand-text/40 underline-offset-4 tabular-nums hover:decoration-current"
								>
									{year}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</section>
	)
}
