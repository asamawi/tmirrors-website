import data from '@/../product/sections/project-portfolio-engine/data.json'
import { ProjectDetail } from './components/ProjectDetail'
import type { Project } from '../../product/sections/project-portfolio-engine/types'

// Coerce types again
const typedProjects = data.projects as unknown as Project[]
const sampleProject = typedProjects[0] // MUVI Cinemas
const relatedProjects = typedProjects.slice(1, 4) // Next 3 projects

export default function ProjectDetailPreview() {
    return (
        <ProjectDetail
            project={sampleProject}
            relatedProjects={relatedProjects}
            onClose={() => console.log('Close detail view')}
        />
    )
}
