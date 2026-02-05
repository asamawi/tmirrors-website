// =============================================================================
// Data Types
// =============================================================================

export interface HeroContent {
    title: string
    highlight: string
    subtitle: string
    primaryAction: string
    secondaryAction: string
}

export interface StatItem {
    label: string
    value: string
}

export interface ServiceSummary {
    id: string
    title: string
    icon: string
    description: string
}

export interface FeaturedProject {
    id: string
    title: string
    location: string
    image: string
}

export interface ClientLogo {
    name: string
    logo: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface HeroSectionProps {
    content: HeroContent
    onPrimaryClick?: () => void
    onSecondaryClick?: () => void
}

export interface StatsStripProps {
    stats: StatItem[]
}

export interface ServicesPreviewProps {
    services: ServiceSummary[]
    onServiceClick?: (id: string) => void
}

export interface FeaturedProjectsProps {
    projects: FeaturedProject[]
    onProjectClick?: (id: string) => void
    onViewAllClick?: () => void
}

export interface ClientTickerProps {
    clients: ClientLogo[]
}
