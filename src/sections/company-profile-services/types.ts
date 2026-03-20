// =============================================================================
// Data Types
// =============================================================================

export interface HistoryEvent {
    year: string
    title: string
    description: string
    image?: string
}

export interface ValueProp {
    title: string
    description: string
}

export interface ServicePillar {
    id: string
    title: string
    description: string
    image?: string
    features: string[]
}

// =============================================================================
// Component Props
// =============================================================================

export interface HistoryTimelineProps {
    events: HistoryEvent[]
}

export interface VisionSectionProps {
    visionStatement: string
}

export interface ValuesGridProps {
    values: ValueProp[]
}

export interface ServicesListProps {
    services: ServicePillar[]
    onGetQuote?: (serviceId: string) => void
}
