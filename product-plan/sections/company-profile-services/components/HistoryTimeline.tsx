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

                <div className="space-y-16 lg:space-y-24">
                    {events.map((event, index) => (
                        <div
                            key={event.year}
                            className={`flex flex-col gap-8 lg:gap-12 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                                }`}
                        >
                            {/* Image */}
                            <div className="lg:w-1/2">
                                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 shadow-xl ring-1 ring-slate-900/10">
                                    {event.image ? (
                                        <img
                                            src={event.image}
                                            alt={event.title}
                                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-amber-500/20 to-slate-200">
                                            <span className="text-6xl font-bold text-slate-300">{event.year}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="lg:w-1/2 flex flex-col justify-center">
                                <div className={`${index % 2 === 0 ? 'lg:pl-8' : 'lg:pr-8'}`}>
                                    <div className="inline-flex items-center rounded-full bg-amber-500/10 px-4 py-1.5 text-sm font-bold text-amber-600 ring-1 ring-inset ring-amber-600/20 mb-4">
                                        {event.year}
                                    </div>
                                    <h3 className="text-3xl font-bold text-slate-900 font-heading mb-4">
                                        {event.title}
                                    </h3>
                                    <p className="text-lg leading-8 text-slate-600 font-body">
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

