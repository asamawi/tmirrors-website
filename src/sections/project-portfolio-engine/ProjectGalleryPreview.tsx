import { useState } from 'react'
import data from '@/../product/sections/project-portfolio-engine/data.json'
import { ProjectGrid } from './components/ProjectGrid'
import type { Project } from '../../product/sections/project-portfolio-engine/types'

// Coerce the raw JSON data to match the strict TypeScript types
// The JSON has string literals that TS treats as generic strings without assertion
const typedProjects = data.projects as unknown as Project[]

export default function ProjectGalleryPreview() {
    const [activeCategory, setActiveCategory] = useState('All')

    return (
        <ProjectGrid
            projects={typedProjects}
            categories={data.filters}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onProjectClick={(id) => console.log('View project details:', id)}
        />
    )
}
