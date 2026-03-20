// =============================================================================
// Data Types
// =============================================================================

export interface Project {
    id: string
    title: string
    location: string
    category: 'Cinemas' | 'Business Centers' | 'Residential' | 'Restaurants'
    client: string
    duration: string
    scope: string
    description: string
    images: string[]
}

// =============================================================================
// Component Props
// =============================================================================

export interface ProjectGridProps {
    projects: Project[]
    categories: string[] // e.g. ["All", "Cinemas", ...]
    activeCategory: string
    onCategoryChange: (category: string) => void
    onProjectClick: (id: string) => void
}

export interface ProjectDetailProps {
    project: Project
    relatedProjects: Project[]
    onClose?: () => void
}
