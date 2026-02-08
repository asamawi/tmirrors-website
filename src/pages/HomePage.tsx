import data from '@/../product/sections/brand-foundation-homepage/data.json'
import { HeroSection, StatsStrip, ServicesPreview, FeaturedProjects, ClientTicker } from '@/../src/sections/brand-foundation-homepage/components'
import { useNavigate } from 'react-router-dom'

export function HomePage() {
    const navigate = useNavigate()

    return (
        <div className="bg-white">
            <HeroSection
                content={data.hero}
                onPrimaryClick={() => navigate('/projects')}
                onSecondaryClick={() => navigate('/contact')}
            />

            <StatsStrip
                stats={data.stats}
            />

            <ServicesPreview
                services={data.services}
                onServiceClick={(_id: string) => navigate(`/services`)}
            />

            <FeaturedProjects
                projects={data.featuredProjects}
                onProjectClick={(_id: string) => navigate(`/projects`)} // Assuming ID isn't linked yet for featured
                onViewAllClick={() => navigate('/projects')}
            />

            <ClientTicker
                clients={data.clients}
            />
        </div>
    )
}
