import data from '@/../product/sections/company-profile-services/data.json'
import { HistoryTimeline, VisionSection, ValuesGrid } from '@/../src/sections/company-profile-services/components'

export function AboutPage() {
    return (
        <div className="bg-white">
            <div className="pt-20 pb-10 text-center bg-slate-50">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl font-heading">About Us</h1>
            </div>

            <HistoryTimeline events={data.history} />

            <VisionSection visionStatement={data.vision} />

            <ValuesGrid values={data.values} />
        </div>
    )
}
