import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@repo/stephen-ui/base/chart'
import { Area, AreaChart, CartesianGrid, ReferenceDot, ReferenceLine, XAxis, YAxis } from 'recharts'
import { getPosition, getTimes } from 'suncalc'

const latitude = 10.762622
const longitude = 106.660172
const ticks = Array.from({ length: 9 }, (_, index) => index * 180)
const chartConfig = { altitude: { label: 'Độ cao Mặt Trời (°)', color: 'var(--brand)' } }

function altitudeAt(time: number) {
	return (getPosition(new Date(time), latitude, longitude).altitude * 180) / Math.PI
}

function formatTime(minutes: number) {
	return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

export function SunChart({ midnight, nowMinutes }: { midnight: number; nowMinutes?: number }) {
	const times = getTimes(new Date(midnight + 12 * 60 * 60_000), latitude, longitude)
	const minuteOfDay = (date: Date) => Math.floor((date.getTime() - midnight) / 60_000)
	const sunrise = minuteOfDay(times.sunrise)
	const sunset = minuteOfDay(times.sunset)
	const events = [
		{ label: 'Mặt trời mọc', date: times.sunrise },
		{ label: 'Thiên đỉnh', date: times.solarNoon },
		{ label: 'Mặt trời lặn', date: times.sunset },
	].map(({ label, date }) => ({
		label,
		minute: minuteOfDay(date),
		altitude: altitudeAt(date.getTime()),
	}))
	const data = Array.from({ length: 289 }, (_, index) => {
		const minute = index * 5
		return { minute, altitude: Number(altitudeAt(midnight + minute * 60_000).toFixed(2)) }
	})

	return (
		<figure className="min-w-0 border p-3">
			<figcaption className="mb-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
				<p className="font-medium sm:shrink-0">Độ cao Mặt Trời tại TP. Hồ Chí Minh</p>
				<dl className="grid w-full grid-cols-3 gap-2 text-sm sm:max-w-xl">
					{events.map(({ label, minute }) => (
						<div key={label}>
							<dt className="text-muted-foreground">{label}</dt>
							<dd className="font-medium tabular-nums">{formatTime(minute)}</dd>
						</div>
					))}
				</dl>
			</figcaption>
			<ChartContainer config={chartConfig} className="h-64 w-full sm:h-80">
				<AreaChart data={data} accessibilityLayer margin={{ right: 12, top: 8 }}>
					<CartesianGrid vertical={false} />
					<XAxis dataKey="minute" type="number" domain={[0, 1440]} ticks={ticks} tickFormatter={formatTime} />
					<YAxis domain={[-90, 90]} width={36} tickFormatter={(value) => `${value}°`} />
					<ReferenceLine y={0} stroke="var(--muted-foreground)" strokeDasharray="3 3" />
					<ChartTooltip
						content={
							<ChartTooltipContent
								labelFormatter={(_, [item]) =>
									item && formatTime((item.payload as (typeof data)[number]).minute)
								}
							/>
						}
					/>
					<Area
						dataKey="altitude"
						stroke="var(--color-altitude)"
						fill="var(--color-altitude)"
						fillOpacity={0.2}
						activeDot={({ cx, cy, payload }) => {
							const { minute } = payload as (typeof data)[number]

							return (
								<text
									x={cx}
									y={cy}
									dy={6}
									textAnchor="middle"
									fontSize={18}
									aria-hidden="true"
									className="pointer-events-none"
								>
									{minute >= sunrise && minute <= sunset ? '☀️' : '🌓'}
								</text>
							)
						}}
					/>
					{events.map(({ label, minute, altitude }) => (
						<ReferenceDot key={label} x={minute} y={altitude} r={4} fill="var(--foreground)" />
					))}
					{nowMinutes !== undefined && (
						<ReferenceLine x={nowMinutes} stroke="var(--brand)" strokeDasharray="3 3" />
					)}
				</AreaChart>
			</ChartContainer>
		</figure>
	)
}
