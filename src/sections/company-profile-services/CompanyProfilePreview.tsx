import data from '@/../product/sections/company-profile-services/data.json'
import { HistoryTimeline, VisionSection, ValuesGrid, ServicesList } from './components'

export default function CompanyProfilePreview() {
    return (
        <div className="bg-white">
            {/* About Section */}
            <HistoryTimeline events={data.history} />

            <VisionSection visionStatement={data.vision} />

            <ValuesGrid values={data.values} />

            {/* Services Section */}
            <div className="border-t border-slate-200">
                <ServicesList
                    services={data.services}
                    onGetQuote={(id) => console.log('Get quote for:', id)}
                />
            </div>
        </div>
    )
}
