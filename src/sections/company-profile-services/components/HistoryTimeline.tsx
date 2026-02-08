import type { HistoryTimelineProps } from '../types'

export function HistoryTimeline({ events }: HistoryTimelineProps) {
    return (
        <div className="bg-slate-50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-heading">
                        Our Journey
                    </h2>
                    <p className="mt-2 text-lg leading-8 text-slate-600 font-body">
                        From humble beginnings in 1982 to a leading MEP solutions provider.
                    </p>
                </div>

                <div className="relative mx-auto max-w-2xl lg:max-w-4xl">
                    {/* Vertical line - hidden on mobile, visible on desktop */}
                    <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-amber-500/0 via-amber-500 to-amber-500/0 md:left-1/2 md:-ml-0.5" />

                    {events.map((event, index) => (
                        <div key={event.year} className={`relative mb-12 md:mb-24 flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                            {/* Timeline Dot */}
                            <div className="absolute left-4 top-0 -ml-1.5 h-3 w-3 rounded-full border-2 border-amber-500 bg-white shadow md:left-1/2 md:-ml-1.5" />

                            {/* Spacer for desktop alignment */}
                            <div className="hidden md:block md:w-1/2" />

                            {/* Content Card */}
                            <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                                <div className="flex flex-col gap-1">
                                    <span className="text-amber-500 font-bold tracking-widest text-sm uppercase font-heading">
                                        {event.year}
                                    </span>
                                    <h3 className="text-xl font-bold text-slate-900 font-heading">
                                        {event.title}
                                    </h3>
                                    <p className="mt-2 text-base leading-7 text-slate-600 font-body">
                                        {event.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
