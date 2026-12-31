'use client'

import { useEffect, useState } from 'react'
import { Button } from '@repo/stephen-ui/base/button'
import { Calendar } from '@repo/stephen-ui/base/calendar'
import { Input } from '@repo/stephen-ui/base/input'
import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@repo/stephen-ui/base/table'
import { getLunarSnapshotSolar, getTodayLunarHours, zodiacHourSolar } from '@repo/stephen-utils/i-ching'
import { SunChart } from './sun-chart'

const vietnamOffset = 7 * 60 * 60 * 1000
const dayMinutes = 24 * 60

const toMinutes = (time: Date) => time.getUTCHours() * 60 + time.getUTCMinutes()
const formatMinutes = (minutes: number) =>
	`${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

function isInHour(minute: number, start: number, end: number) {
	return start <= end ? minute >= start && minute < end : minute >= start || minute < end
}

export function LunarTimeChart({ initialTime }: { initialTime: number }) {
	const [time, setTime] = useState(initialTime)
	const [now, setNow] = useState(initialTime)

	useEffect(() => {
		const timer = setInterval(() => setNow(Date.now()), 60_000)
		return () => clearInterval(timer)
	}, [])

	const date = new Date(time)
	// The calendar and chart use the same GMT+7 wall time as the lunar data.
	const vietnamDate = new Date(time + vietnamOffset)
	const vietnamNow = new Date(now + vietnamOffset)
	const minutes = toMinutes(vietnamDate)
	const today = vietnamDate.toISOString().slice(0, 10) === vietnamNow.toISOString().slice(0, 10)
	const nowMinutes = toMinutes(vietnamNow)
	const calendarDay = new Date(vietnamDate.getUTCFullYear(), vietnamDate.getUTCMonth(), vietnamDate.getUTCDate())
	const calendarToday = new Date(vietnamNow.getUTCFullYear(), vietnamNow.getUTCMonth(), vietnamNow.getUTCDate())
	const midnight =
		Date.UTC(vietnamDate.getUTCFullYear(), vietnamDate.getUTCMonth(), vietnamDate.getUTCDate()) - vietnamOffset
	const { lunar, zodiacDay, zodiacMonth, zodiacYear, tietKhi, week } = getLunarSnapshotSolar(date)
	const { canChi: zodiacHour } = zodiacHourSolar(date)
	const hours = getTodayLunarHours(date)

	return (
		<section lang="vi" aria-label="Lịch âm và giờ Mặt Trời" className="space-y-5 px-4 py-6 sm:px-8">
			<div className="space-y-1 text-center text-sm text-muted-foreground" aria-live="polite">
				<p>
					{formatMinutes(minutes)} · {vietnamDate.toLocaleDateString('vi-VN', { timeZone: 'UTC' })} dương lịch
					·{' '}
					<strong className="text-foreground">
						{lunar.day}/{lunar.month}/{lunar.year}
						{lunar.leap ? ' (nhuận)' : ''} âm lịch
					</strong>
				</p>
				<p>
					Giờ {zodiacHour} · Ngày {zodiacDay} · Tháng {zodiacMonth} · Năm {zodiacYear}
				</p>
				<p>
					Tiết {tietKhi.name} · Nguyệt lệnh {tietKhi.nguyetLenh}
				</p>
				<p>
					Tuần {week.name} · {week.none.join(' – ')} không
				</p>
			</div>

			<div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_auto]">
				<SunChart midnight={midnight} nowMinutes={today ? nowMinutes : undefined} />
				<div className="mx-auto w-fit space-y-3 p-3">
					<Calendar
						mode="single"
						today={calendarToday}
						selected={calendarDay}
						defaultMonth={calendarDay}
						onSelect={(day) => {
							if (day) setTime(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate()) - vietnamOffset)
						}}
					/>
					<div className="flex items-end gap-3">
						<label htmlFor="lunar-time" className="flex grow flex-col gap-1 text-sm">
							Giờ (GMT+7)
							<Input
								id="lunar-time"
								type="time"
								required
								value={formatMinutes(minutes)}
								onChange={({ target }) => {
									if (target.value) setTime(midnight + target.valueAsNumber)
								}}
							/>
						</label>
						<Button type="button" variant="secondary" onClick={() => setTime(Date.now())}>
							Bây giờ
						</Button>
					</div>
				</div>
			</div>

			<Table className="border">
				<TableCaption>Khung giờ 12 địa chi (GMT+7)</TableCaption>
				<TableHeader>
					<TableRow>
						<TableHead>Chi</TableHead>
						<TableHead>Can Chi</TableHead>
						<TableHead>Bắt đầu</TableHead>
						<TableHead>Kết thúc</TableHead>
						<TableHead className="text-right">Khoảng (phút)</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{hours.map(({ chi, canChi, rangeMinutes: [start, end] }) => (
						<TableRow
							key={chi}
							aria-current={isInHour(minutes, start, end) ? 'time' : undefined}
							className="aria-[current=time]:bg-muted aria-[current=time]:font-semibold"
						>
							<TableCell>
								{chi}
								{today && isInHour(nowMinutes, start, end) && (
									<span role="img" aria-label="Giờ hiện tại" className="relative ml-2 inline-flex">
										<span
											aria-hidden="true"
											className="absolute inset-0 m-auto size-2.5 rounded-full bg-red-300/75 motion-safe:animate-ping"
										/>
										⏰
									</span>
								)}
							</TableCell>
							<TableCell>{canChi}</TableCell>
							<TableCell>{formatMinutes(start)}</TableCell>
							<TableCell>{formatMinutes(end)}</TableCell>
							<TableCell className="text-right tabular-nums">
								{(end - start + dayMinutes) % dayMinutes}
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</section>
	)
}
