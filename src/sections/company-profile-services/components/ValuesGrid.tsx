import { ShieldCheck, Users, Clock, Wrench } from 'lucide-react'
import type { ValuesGridProps } from '../types'

const ICONS = [Users, Wrench, ShieldCheck, Clock]

export function ValuesGrid({ values }: ValuesGridProps) {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-amber-500 font-body uppercase tracking-wider">Why Choose Us</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-heading">
                        Commitment to Excellence
                    </p>
                    <p className="mt-6 text-lg leading-8 text-slate-600 font-body">
                        Our perspective consists of achieving high-quality coordination and execution with reasonable and competitive prices.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
                        {values.map((value, index) => {
                            const Icon = ICONS[index % ICONS.length]
                            return (
                                <div key={value.title} className="flex flex-col items-start bg-slate-50 p-8 rounded-2xl transition-transform hover:-translate-y-1 hover:shadow-lg duration-300">
                                    <div className="rounded-lg bg-slate-900 p-3 ring-1 ring-slate-900/10 mb-6 group-hover:bg-amber-500">
                                        <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                                    </div>
                                    <dt className="text-lg font-bold leading-7 text-slate-900 font-heading">
                                        {value.title}
                                    </dt>
                                    <dd className="mt-2 flex flex-auto flex-col text-base leading-7 text-slate-600 font-body">
                                        <p className="flex-auto">{value.description}</p>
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
