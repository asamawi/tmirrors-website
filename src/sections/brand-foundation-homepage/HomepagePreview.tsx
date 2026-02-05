import data from '@/../product/sections/brand-foundation-homepage/data.json'
import { HeroSection, StatsStrip, ServicesPreview, FeaturedProjects, ClientTicker } from './components'

export default function HomepagePreview() {
    return (
        <div className="bg-white">
            <HeroSection
                content={data.hero}
                onPrimaryClick={() => console.log('Primary CTA clicked')}
                onSecondaryClick={() => console.log('Secondary CTA clicked')}
            />

            <StatsStrip
                stats={data.stats}
            />

            <ServicesPreview
                services={data.services}
                onServiceClick={(id) => console.log('Service clicked:', id)}
            />

            <FeaturedProjects
                projects={data.featuredProjects}
                onProjectClick={(id) => console.log('Project clicked:', id)}
                onViewAllClick={() => console.log('View All clicked')}
            />

            <ClientTicker
                clients={data.clients}
            />
        </div>
    )
}
