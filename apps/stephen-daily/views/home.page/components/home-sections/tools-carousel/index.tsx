'use client'

import KeaBird from '@/components/kea-bird'
import { GridRow } from '@repo/stephen-ui/daily-components'
import { CodeXml, GitBranch, Layers, PenTool, Terminal } from 'lucide-react'
import Image from 'next/image'
import type { ComponentType, SVGProps } from 'react'
import Marquee from 'react-fast-marquee'

type ToolItem = {
	title: string
	subtitle: string
	icon: ComponentType<SVGProps<SVGSVGElement>> | string
}

const ITEMS: ToolItem[] = [
	{ title: 'TypeScript', subtitle: 'Language', icon: CodeXml },
	{ title: 'React', subtitle: 'UI library', icon: Layers },
	{ title: 'Figma', subtitle: 'Design', icon: PenTool },
	{ title: 'Git', subtitle: 'Version control', icon: GitBranch },
	{ title: 'Node.js', subtitle: 'Runtime', icon: Terminal },
]

export default function ToolsCarousel() {
	const cards = ITEMS.map(({ title, subtitle, icon: Icon }) => (
		<li
			key={title}
			className="border-border flex min-h-28 w-44 shrink-0 flex-col items-center justify-center gap-1 border-r border-dashed px-4 py-4 text-center sm:w-52"
		>
			{typeof Icon === 'string' ? (
				<Image src={Icon} alt="" width={28} height={28} className="size-7 object-contain" unoptimized />
			) : (
				<Icon aria-hidden="true" className="size-7" />
			)}
			<span className="text-sm font-semibold">{title}</span>
			<span className="text-muted-foreground font-mono text-xs">{subtitle}</span>
		</li>
	))

	return (
		<GridRow className="relative">
			<ul aria-label="Tools" className="flex overflow-x-auto motion-safe:sr-only">
				{cards}
			</ul>
			<div aria-hidden="true" className="motion-reduce:hidden">
				<Marquee autoFill pauseOnHover speed={30}>
					<ul className="flex">{cards}</ul>
				</Marquee>
			</div>
			<div className="absolute top-1/2 -right-6 z-20 size-44 -translate-y-1/2 sm:right-5 sm:size-56 md:size-64 lg:size-72">
				<KeaBird className="rotate-3" />
			</div>
		</GridRow>
	)
}
