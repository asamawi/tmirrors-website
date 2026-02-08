import data from '@/../product/sections/company-profile-services/data.json'
import { ServicesList } from '@/../src/sections/company-profile-services/components'
import { useNavigate } from 'react-router-dom'

export function ServicesPage() {
    const navigate = useNavigate()

    return (
        <div className="bg-white">
            <div className="pt-20 pb-10 text-center bg-slate-50 border-b border-slate-200">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl font-heading">Our Services</h1>
            </div>

            <ServicesList
                services={data.services}
                onGetQuote={() => navigate('/contact')}
            />
        </div>
    )
}
