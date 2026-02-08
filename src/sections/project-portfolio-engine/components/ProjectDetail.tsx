import { ArrowLeft, Clock, MapPin, Building2, Wrench } from 'lucide-react'
import type { ProjectDetailProps } from '../../../../product/sections/project-portfolio-engine/types'
import { ProjectCard } from './ProjectCard'

export function ProjectDetail({ project, relatedProjects, onClose }: ProjectDetailProps) {
    return (
        <div className="bg-white min-h-screen">
            {/* Breadcrumb / Back Navigation */}
            <div className="border-b border-slate-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <button
                        onClick={onClose}
                        className="py-6 text-sm font-semibold text-slate-500 hover:text-amber-500 flex items-center gap-2 transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" /> Back to Project Gallery
                    </button>
                </div>
            </div>

            {/* Hero Gallery */}
            <div className="bg-slate-900 py-12 lg:py-20">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="order-2 lg:order-1">
                            <span className="inline-flex items-center rounded-md bg-amber-500/10 px-2 py-1 text-xs font-medium text-amber-500 ring-1 ring-inset ring-amber-500/20 mb-4">
                                {project.category}
                            </span>
                            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl font-heading mb-6">
                                {project.title}
                            </h1>
                            <p className="text-xl leading-8 text-slate-300 font-body mb-8">
                                {project.description}
                            </p>

                            {/* Key Stats Grid */}
                            <dl className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-slate-800 pt-10">
                                <div>
                                    <dt className="text-sm font-semibold leading-6 text-slate-400 font-heading uppercase tracking-wide flex items-center gap-2">
                                        <Building2 className="h-4 w-4 text-amber-500" /> Client
                                    </dt>
                                    <dd className="mt-2 text-lg font-bold leading-7 text-white">{project.client}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-semibold leading-6 text-slate-400 font-heading uppercase tracking-wide flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-amber-500" /> Location
                                    </dt>
                                    <dd className="mt-2 text-lg font-bold leading-7 text-white">{project.location}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-semibold leading-6 text-slate-400 font-heading uppercase tracking-wide flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-amber-500" /> Duration
                                    </dt>
                                    <dd className="mt-2 text-lg font-bold leading-7 text-white">{project.duration}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-semibold leading-6 text-slate-400 font-heading uppercase tracking-wide flex items-center gap-2">
                                        <Wrench className="h-4 w-4 text-amber-500" /> Scope
                                    </dt>
                                    <dd className="mt-2 text-lg font-bold leading-7 text-white">{project.scope}</dd>
                                </div>
                            </dl>
                        </div>

                        {/* Main Image */}
                        <div className="order-1 lg:order-2">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-800 shadow-2xl ring-1 ring-white/10">
                                <img
                                    src={project.images[0]}
                                    alt={project.title}
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Additional Gallery Grid (if more images) */}
            {project.images.length > 1 && (
                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
                    <h3 className="text-2xl font-bold tracking-tight text-slate-900 mb-8 font-heading">Project Gallery</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {project.images.slice(1).map((img, idx) => (
                            <div key={idx} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-900/5">
                                <img src={img} alt={`Gallery ${idx}`} className="absolute inset-0 h-full w-full object-cover hover:scale-105 transition-transform duration-500" />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Related Projects */}
            {relatedProjects.length > 0 && (
                <div className="bg-slate-50 py-24 sm:py-32 border-t border-slate-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900 font-heading mb-12">Related Projects</h2>
                        <div className="grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                            {relatedProjects.map((p) => (
                                <ProjectCard key={p.id} project={p} onClick={() => { }} />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
