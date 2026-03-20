import type { StatsStripProps } from '../types'

export function StatsStrip({ stats }: StatsStripProps) {
    return (
        <div className="bg-amber-500 py-12 relative overflow-hidden">
            {/* Subtle texture/pattern overlay */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

            <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
                <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="mx-auto flex max-w-xs flex-col gap-y-2">
                            <dt className="text-sm font-semibold leading-7 text-slate-900 uppercase tracking-wider opacity-80 font-body">
                                {stat.label}
                            </dt>
                            <dd className="order-first text-4xl font-bold tracking-tight text-white sm:text-5xl font-heading">
                                {stat.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    )
}
