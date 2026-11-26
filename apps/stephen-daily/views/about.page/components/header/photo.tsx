import { DailyBaseImage } from '@repo/stephen-ui/daily-components'

function AboutPhoto() {
	return (
		<div className="relative mt-6 aspect-3/1 w-full overflow-hidden bg-brand md:-z-20 md:mt-auto">
			<svg aria-hidden="true" focusable="false" className="absolute size-0">
				<defs>
					<filter id="about-photo-ink" colorInterpolationFilters="sRGB">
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
						<feFlood floodColor="var(--brand)" result="brand" />
						<feComposite in="brand" in2="inkGrain" operator="in" result="ink" />
						<feComposite in="ink" in2="SourceAlpha" operator="in" result="subjectInk" />
						<feBlend in="SourceGraphic" in2="subjectInk" mode="multiply" />
					</filter>
				</defs>
			</svg>
			<DailyBaseImage
				src="/assets/images/avt/me_13.png"
				alt="Stephen Ming taking a mirror selfie"
				fill
				containerClassName="right-auto w-[120%] max-w-none"
				className="-scale-x-100 object-cover object-[center_83%]"
				style={{ filter: 'grayscale(1) contrast(1.15) url("#about-photo-ink")' }}
				sizes="(min-width: 768px) 60vw, 120vw"
				hideGrain
			/>
		</div>
	)
}

export default AboutPhoto
