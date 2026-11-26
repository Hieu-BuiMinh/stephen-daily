import { DailyBaseImage, DailyKraftPaperContainer, DailyNoiseOverlay } from '@repo/stephen-ui/daily-components'

function AboutAvatar() {
	return (
		<div className="relative md:static">
			<svg aria-hidden="true" focusable="false" className="absolute size-0">
				<filter
					id="about-avatar-outline"
					x="-20%"
					y="-20%"
					width="140%"
					height="140%"
					colorInterpolationFilters="sRGB"
				>
					<feMorphology in="SourceAlpha" operator="dilate" radius="5" result="expanded" />
					<feFlood floodColor="#fffdf5" />
					<feComposite in2="expanded" operator="in" result="outline" />
					<feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="7" result="noise" />
					<feDisplacementMap
						in="outline"
						in2="noise"
						scale="5"
						xChannelSelector="R"
						yChannelSelector="G"
						result="roughOutline"
					/>
					<feComposite in="SourceGraphic" in2="roughOutline" operator="over" />
				</filter>
			</svg>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-[3%] bottom-0 -z-10 md:top-0 md:left-[44%]"
			>
				<DailyKraftPaperContainer
					textureSrc="/assets/images/textures/kraft-paper/21.webp"
					className="size-full bg-brand [&>img]:mix-blend-multiply"
					style={{ clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0 100%)' }}
					opacity={1}
					sizes="(min-width: 1280px) 717px, (min-width: 768px) 56vw, 336px"
				>
					<DailyNoiseOverlay
						className="absolute inset-0 w-full [&>span]:bg-size-[260px_auto] [&>span]:bg-repeat"
						noise={{ overlay: 100, opacity: 0.5, blendMode: 'soft-light' }}
					/>
				</DailyKraftPaperContainer>
			</div>
			<div className="relative origin-bottom scale-125">
				<DailyBaseImage
					src="/assets/images/avt/edited/me_15.png"
					alt="Portrait of Stephen Ming"
					width={1611}
					height={1698}
					containerClassName="block w-full"
					className="w-full"
					style={{ filter: 'grayscale(1) sepia(.18) contrast(1.25) url("#about-avatar-outline")' }}
					sizes="(min-width: 768px) 625px, 500px"
					hideGrain
				/>
				<svg
					aria-hidden="true"
					focusable="false"
					viewBox="0 0 1611 1698"
					className="pointer-events-none absolute inset-0 size-full overflow-visible text-brand mix-blend-multiply"
				>
					<defs>
						<filter id="about-avatar-ink" x="-5%" y="-30%" width="110%" height="160%">
							<feTurbulence
								type="fractalNoise"
								baseFrequency="0.12 0.6"
								numOctaves="3"
								seed="12"
								result="grain"
							/>
							<feColorMatrix
								in="grain"
								type="matrix"
								values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.8 0 0 0 0.2"
								result="inkGrain"
							/>
							<feComposite in="SourceGraphic" in2="inkGrain" operator="in" result="ink" />
							<feDisplacementMap
								in="ink"
								in2="grain"
								scale="8"
								xChannelSelector="R"
								yChannelSelector="G"
							/>
						</filter>
					</defs>
					<g
						fill="currentColor"
						filter="url(#about-avatar-ink)"
						transform="translate(848 752) scale(1.1) translate(-848 -752)"
					>
						<path d="M 510 716 L 1184 681 L 1193 784 L 521 814 Z" />
						<path d="M 503 728 L 1178 691 L 1184 711 L 506 746 Z" opacity="0.45" />
						<path d="M 522 797 L 1188 767 L 1190 794 L 526 823 Z" opacity="0.5" />
					</g>
				</svg>
			</div>
		</div>
	)
}

export default AboutAvatar
