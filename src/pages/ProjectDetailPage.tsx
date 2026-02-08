import { useParams, useNavigate } from 'react-router-dom'
import data from '@/../product/sections/project-portfolio-engine/data.json'
import { ProjectDetail } from '@/../src/sections/project-portfolio-engine/components'
import type { Project } from '@/../product/sections/project-portfolio-engine/types'

const typedProjects = data.projects as unknown as Project[]

export function ProjectDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()

    const project = typedProjects.find(p => p.id === id)

    // Simple related projects logic (just take first 3 that aren't this one)
    const relatedProjects = typedProjects.filter(p => p.id !== id).slice(0, 3)

    if (!project) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-slate-900">Project Not Found</h2>
                <button
                    onClick={() => navigate('/projects')}
                    className="mt-4 text-amber-500 hover:text-amber-600 font-semibold"
                >
                    Back to Projects
                </button>
            </div>
        )
    }

    return (
        <ProjectDetail
            project={project}
            relatedProjects={relatedProjects}
            onClose={() => navigate('/projects')}
        />
    )
}
