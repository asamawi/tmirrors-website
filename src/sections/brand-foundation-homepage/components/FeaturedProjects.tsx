import { ArrowRight } from 'lucide-react'
import type { FeaturedProjectsProps } from '../types'

export function FeaturedProjects({ projects, onProjectClick, onViewAllClick }: FeaturedProjectsProps) {
    return (
        <div className="bg-slate-950 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-heading">
                            Featured Projects
                        </h2>
                        <p className="mt-2 text-lg leading-8 text-slate-400 font-body">
                            A selection of our landmark executions across the Kingdom.
                        </p>
                    </div>
                    <button
                        onClick={onViewAllClick}
                        className="text-amber-500 hover:text-amber-400 font-semibold flex items-center gap-2 transition-colors mb-2"
                    >
                        View all projects <ArrowRight className="h-4 w-4" />
                    </button>
                </div>

                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {projects.map((project) => (
                        <article
                            key={project.id}
                            className="relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-slate-900 px-8 pb-8 pt-80 sm:pt-48 lg:pt-80 group cursor-pointer"
                            onClick={() => onProjectClick?.(project.id)}
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                            <div className="absolute inset-0 -z-10 ring-1 ring-inset ring-slate-900/10" />

                            <h3 className="mt-3 text-lg font-bold leading-6 text-white group-hover:text-amber-500 transition-colors font-heading">
                                <span className="absolute inset-0" />
                                {project.title}
                            </h3>
                            <p className="text-sm leading-6 text-slate-300 font-body border-l-2 border-amber-500 pl-3 mt-2">
                                {project.location}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    )
}
