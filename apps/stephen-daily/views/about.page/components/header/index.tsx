import AboutAvatar from '@/views/about.page/components/header/avatar'
import AboutPhoto from '@/views/about.page/components/header/photo'
import { DailyNoiseOverlay } from '@repo/stephen-ui/daily-components'

function AboutHeader() {
	return (
		<header className="@container relative isolate overflow-hidden px-4 pt-5 text-foreground sm:px-8">
			<svg aria-hidden="true" focusable="false" className="absolute size-0">
				<defs>
					<filter id="about-title-ink" x="-5%" y="-10%" width="110%" height="120%">
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.65"
							numOctaves="3"
							seed="12"
							result="grain"
						/>
						<feColorMatrix
							in="grain"
							type="matrix"
							values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 -0.25"
							result="inkGrain"
						/>
						<feComposite in="SourceGraphic" in2="inkGrain" operator="in" result="ink" />
						<feDisplacementMap in="ink" in2="grain" scale="0.6" xChannelSelector="R" yChannelSelector="G" />
					</filter>
				</defs>
			</svg>
			<DailyNoiseOverlay
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 w-full dark:hidden [&>span]:bg-size-[420px_auto] [&>span]:bg-repeat"
				noise={{ overlay: 100, opacity: 0.18, blendMode: 'multiply' }}
			/>
			<div className="grid items-end pt-6 md:min-h-104 md:grid-cols-[54%_46%] md:pt-2 italic">
				<div className="relative pb-3 md:col-start-1 md:row-start-1 md:flex md:flex-col md:self-stretch md:pt-10 md:pb-0">
					<h1 className="font-yeseva font-medium text-[clamp(3rem,13cqw,10rem)] leading-[0.88] tracking-[-0.065em]">
						Stephen
						<br />
						<span className="relative inline-block text-brand/25">
							Ming.
							<span
								aria-hidden="true"
								className="pointer-events-none absolute inset-0 text-brand mix-blend-multiply dark:mix-blend-normal"
								style={{ filter: 'url("#about-title-ink")' }}
							>
								Ming.
							</span>
						</span>
					</h1>
					<AboutPhoto />
				</div>
				<div className="mx-auto w-full max-w-100 md:col-start-2 md:row-start-1 md:ml-[-18%] md:w-[128%] md:max-w-125">
					<AboutAvatar />
				</div>
			</div>
		</header>
	)
}

export default AboutHeader
