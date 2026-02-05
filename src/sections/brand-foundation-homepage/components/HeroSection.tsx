import { ArrowRight } from 'lucide-react'
import type { HeroSectionProps } from '../types'

export function HeroSection({ content, onPrimaryClick, onSecondaryClick }: HeroSectionProps) {
    return (
        <div className="relative isolate overflow-hidden bg-slate-900 h-[90vh] flex items-center">
            {/* Background Image/Pattern */}
            <div className="absolute inset-0 -z-10 h-full w-full object-cover">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-transparent" />
                {/* Placeholder for actual background image */}
                <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2670&auto=format&fit=crop"
                    alt="Construction Site"
                    className="h-full w-full object-cover opacity-30 mix-blend-overlay"
                />
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full">
                <div className="max-w-2xl">
                    <div className="mb-6 flex items-center gap-2">
                        <div className="h-1 w-12 bg-amber-500 rounded-full" />
                        <span className="text-amber-500 font-bold tracking-widest text-sm uppercase font-heading">
                            Est. {content.highlight}
                        </span>
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-7xl font-heading mb-8 leading-tight">
                        {content.title} <span className="text-amber-500 block">{content.highlight}</span>
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-slate-300 font-body max-w-xl border-l-2 border-slate-700 pl-6">
                        {content.subtitle}
                    </p>

                    <div className="mt-10 flex items-center gap-x-6">
                        <button
                            onClick={onPrimaryClick}
                            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-md bg-amber-500 px-8 py-4 text-sm font-bold text-white shadow-sm transition-all hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                        >
                            <span className="relative z-10">{content.primaryAction}</span>
                            <ArrowRight className="h-4 w-4 relative z-10 transition-transform group-hover:translate-x-1" />
                        </button>

                        <button
                            onClick={onSecondaryClick}
                            className="text-sm font-semibold leading-6 text-white hover:text-amber-500 transition-colors"
                        >
                            {content.secondaryAction} <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
