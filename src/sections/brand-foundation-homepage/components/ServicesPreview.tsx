import { Fan, Zap, Droplet, ArrowRight, Wrench } from 'lucide-react'
import type { ServicesPreviewProps, ServiceSummary } from '../types'

const ICONS: Record<string, any> = {
    Fan,
    Zap,
    Droplet,
    Wrench // Fallback or extra
}

export function ServicesPreview({ services, onServiceClick }: ServicesPreviewProps) {
    return (
        <div className="bg-slate-50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-heading">
                        Our Expertise
                    </h2>
                    <p className="mt-2 text-lg leading-8 text-slate-600 font-body">
                        Comprehensive MEP solutions delivered with precision and engineering excellence.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {services.map((service) => {
                            const IconComponent = ICONS[service.icon] || Wrench
                            return (
                                <div key={service.id} className="flex flex-col group cursor-pointer" onClick={() => onServiceClick?.(service.id)}>
                                    <dt className="text-base font-semibold leading-7 text-slate-900 font-heading flex items-center gap-3">
                                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-slate-900 group-hover:bg-amber-500 transition-colors duration-300">
                                            <IconComponent className="h-7 w-7 text-white" aria-hidden="true" />
                                        </div>
                                        <span className="text-xl group-hover:text-amber-600 transition-colors">{service.title}</span>
                                    </dt>
                                    <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-slate-600 font-body">
                                        <p className="flex-auto border-l-2 border-slate-200 pl-4 group-hover:border-amber-500 transition-colors duration-300">
                                            {service.description}
                                        </p>
                                        <p className="mt-6">
                                            <span className="text-sm font-semibold leading-6 text-amber-600 flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300">
                                                Learn more <ArrowRight className="h-4 w-4" />
                                            </span>
                                        </p>
                                    </dd>
                                </div>
                            )
                        })}
                    </dl>
                </div>
            </div>
        </div>
    )
}
