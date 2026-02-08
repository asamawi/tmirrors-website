import type { ProjectGridProps } from '../../../../product/sections/project-portfolio-engine/types'
import { ProjectCard } from './ProjectCard'

export function ProjectGrid({
    projects,
    categories,
    activeCategory,
    onCategoryChange,
    onProjectClick
}: ProjectGridProps) {

    // Filter projects based on active category
    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(p => p.category === activeCategory)

    return (
        <div className="bg-slate-50 min-h-screen py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-heading">
                        Our Portfolio
                    </h2>
                    <p className="mt-2 text-lg leading-8 text-slate-600 font-body">
                        A showcase of engineering excellence across the Kingdom.
                    </p>
                </div>

                {/* Filter Bar */}
                <div className="flex flex-wrapjustify-center gap-4 mb-16">
                    <div className="inline-flex rounded-lg bg-slate-200 p-1 mx-auto flex-wrap justify-center">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => onCategoryChange(category)}
                                className={`
                            px-4 py-2 text-sm font-medium rounded-md transition-all duration-200
                            ${activeCategory === category
                                        ? 'bg-white text-slate-900 shadow-sm'
                                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                                    }
                        `}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onClick={onProjectClick}
                        />
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-slate-500 text-lg">No projects found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
