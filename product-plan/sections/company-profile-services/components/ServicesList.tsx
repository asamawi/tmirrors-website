import { CheckCircle2, ArrowRight } from 'lucide-react'
import type { ServicesListProps } from '../types'

export function ServicesList({ services, onGetQuote }: ServicesListProps) {
    return (
        <div className="bg-slate-50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-heading">
                        Comprehensive MEP Solutions
                    </h2>
                    <p className="mt-2 text-lg leading-8 text-slate-600 font-body">
                        Delivering end-to-end expertise across all major building systems.
                    </p>
                </div>

                <div className="space-y-16">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                        >
                            {/* Visual / Image Block */}
                            <div className="w-full lg:w-1/2">
                                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900 shadow-xl ring-1 ring-slate-900/10 group">
                                    {service.image ? (
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                                            <span className="text-4xl font-bold text-slate-700 uppercase tracking-widest">{service.title}</span>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-end p-8">
                                        <h3 className="text-2xl font-bold text-white font-heading">{service.title} Systems</h3>
                                    </div>
                                </div>
                            </div>

                            {/* Content Block */}
                            <div className="w-full lg:w-1/2">
                                <div className="max-w-lg">
                                    <div className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-600 ring-1 ring-inset ring-amber-600/20 mb-4">
                                        Service Division 0{index + 1}
                                    </div>
                                    <h3 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-heading mb-6">
                                        {service.title} Engineering
                                    </h3>
                                    <p className="text-lg leading-8 text-slate-600 mb-8 max-w-prose">
                                        {service.description}
                                    </p>

                                    <ul role="list" className="space-y-4 mb-10">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex gap-x-3 text-slate-700">
                                                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-amber-500" aria-hidden="true" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <button
                                        onClick={() => onGetQuote?.(service.id)}
                                        className="group text-sm font-semibold leading-6 text-amber-600 hover:text-amber-500 flex items-center gap-2"
                                    >
                                        Request Quote for {service.title} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
