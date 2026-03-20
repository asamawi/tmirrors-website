import { Quote } from 'lucide-react'
import type { VisionSectionProps } from '../types'

export function VisionSection({ visionStatement }: VisionSectionProps) {
    return (
        <section className="relative isolate overflow-hidden bg-slate-900 px-6 py-24 sm:py-32 lg:px-8">
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.slate.800),theme(colors.slate.900))] opacity-20" />
            <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-slate-950 shadow-xl shadow-slate-950/20 ring-1 ring-slate-900 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />

            <div className="mx-auto max-w-2xl lg:max-w-4xl">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 rounded-full bg-amber-500/10 flex items-center justify-center mb-8">
                        <Quote className="h-6 w-6 text-amber-500" />
                    </div>
                    {/* Vision Tag */}
                    <span className="text-amber-500 font-bold tracking-widest text-sm uppercase font-heading mb-4 block">
                        Our Vision
                    </span>
                </div>

                <figure className="mt-4">
                    <blockquote className="text-center text-xl font-semibold leading-8 text-white sm:text-2xl sm:leading-9 font-heading">
                        <p>"{visionStatement}"</p>
                    </blockquote>
                    <figcaption className="mt-10">
                        <div className="mt-4 flex items-center justify-center space-x-3 text-base">
                            <div className="font-semibold text-white">Triple Mirrors Contracting Co.</div>
                            <svg viewBox="0 0 2 2" width={3} height={3} aria-hidden="true" className="fill-slate-500">
                                <circle cx={1} cy={1} r={1} />
                            </svg>
                            <div className="text-slate-400">Since 1982</div>
                        </div>
                    </figcaption>
                </figure>
            </div>
        </section>
    )
}
