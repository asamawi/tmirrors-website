import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import data from '@/../product/sections/project-portfolio-engine/data.json'
import { ProjectGrid } from '@/../src/sections/project-portfolio-engine/components'
// Import Project interface properly to type cast the JSON
import type { Project } from '@/../product/sections/project-portfolio-engine/types'

const typedProjects = data.projects as unknown as Project[]

export function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState('All')
    const navigate = useNavigate()

    return (
        <div className="bg-white">
            <div className="pt-20 pb-10 text-center bg-slate-50 border-b border-slate-200">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl font-heading">Our Projects</h1>
            </div>

            <ProjectGrid
                projects={typedProjects}
                categories={data.filters}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                onProjectClick={(id) => navigate(`/projects/${id}`)}
            />
        </div>
    )
}
