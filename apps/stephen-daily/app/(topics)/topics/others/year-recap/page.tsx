import { permanentRedirect } from 'next/navigation'

export default function LegacyYearRecapPage() {
	permanentRedirect('/year-recap')
}
