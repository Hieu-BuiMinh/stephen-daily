export function TimelineIntro({ years }: { years: string[] }) {
	return (
		<section className="min-w-0 border-b py-6 lg:sticky lg:top-0 lg:flex lg:min-h-svh lg:items-center lg:self-start lg:border-0 lg:pr-24">
			<div className="max-w-xl">
				<h1 className="font-yeseva text-4xl leading-tight tracking-tight text-brand sm:text-5xl">
					Looking Back
				</h1>
				<p className="mt-4 font-playfair text-2xl leading-tight sm:text-3xl">Every step tells a story.</p>
				<p className="mt-6 font-playfair text-sm leading-relaxed text-muted-foreground italic">
					A collection of events, memories, and reflections from different stages of my life.
				</p>
				<nav aria-label="Jump to year" className="mt-6 hidden lg:block">
					<ul className="flex flex-wrap gap-x-4 gap-y-2">
						{years.map((year) => (
							<li key={year}>
								<a href={`#year-${year}`} className="font-mono text-sm text-brand-text hover:underline">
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
