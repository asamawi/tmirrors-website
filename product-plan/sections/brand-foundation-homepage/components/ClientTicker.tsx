import type { ClientTickerProps } from '../types'

export function ClientTicker({ clients }: ClientTickerProps) {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="text-center text-lg font-semibold leading-8 text-slate-900 font-heading mb-10">
                    Trusted by the Kingdom's leading developers and brands
                </h2>

                <div className="relative flex overflow-x-hidden group">
                    <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-4">
                        {/* First set of logos */}
                        {clients.map((client) => (
                            <div key={client.name} className="mx-4 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer">
                                {/* Placeholder for logo - using text if image fails or for dev */}
                                <div className="h-12 flex items-center gap-2">
                                    <span className="text-xl font-bold font-heading text-slate-800">{client.name}</span>
                                </div>
                            </div>
                        ))}
                        {/* Duplicate set for infinite scroll effect */}
                        {clients.map((client) => (
                            <div key={`${client.name}-duplicate`} className="mx-4 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer">
                                <div className="h-12 flex items-center gap-2">
                                    <span className="text-xl font-bold font-heading text-slate-800">{client.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Gradient masks for smooth fade edges */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white to-transparent dark:from-slate-950"></div>
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white to-transparent dark:from-slate-950"></div>
                </div>
            </div>
        </div>
    )
}
