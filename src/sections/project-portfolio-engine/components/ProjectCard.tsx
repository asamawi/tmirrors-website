import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../../../product/sections/project-portfolio-engine/types'

interface ProjectCardProps {
    project: Project
    onClick: (id: string) => void
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
    return (
        <div
            className="group relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-slate-900 aspect-[4/5] sm:aspect-[3/4] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-900/20"
            onClick={() => onClick(project.id)}
        >
            <img
                src={project.images[0]}
                alt={project.title}
                className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

            <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                    <span className="inline-flex items-center rounded-md bg-amber-500/10 px-2 py-1 text-xs font-medium text-amber-500 ring-1 ring-inset ring-amber-500/20 backdrop-blur-sm">
                        {project.category}
                    </span>
                </div>

                <h3 className="text-xl font-bold leading-tight text-white font-heading">
                    {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-300 font-body line-clamp-2">
                    {project.location}
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-amber-500 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    View Case Study <ArrowUpRight className="h-4 w-4" />
                </div>
            </div>
        </div>
    )
}
