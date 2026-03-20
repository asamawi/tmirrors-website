import { MessageCircle, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'
import type { ContactChannelsProps } from '../types'

const ICONS: Record<string, any> = {
    MessageCircle,
    Mail,
    Phone,
    MapPin
}

export function ContactChannels({ channels }: ContactChannelsProps) {
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-2 lg:gap-8">
            {channels.map((channel) => {
                const Icon = ICONS[channel.icon] || MessageCircle

                return (
                    <div key={channel.id} className="rounded-2xl bg-slate-50 p-10 transition-all hover:bg-slate-100 group">
                        <h3 className="text-base font-semibold leading-7 text-slate-900 flex items-center gap-3 font-heading">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white ring-1 ring-slate-900/10 group-hover:ring-amber-500/50 transition-colors">
                                <Icon className="h-6 w-6 text-amber-500" />
                            </div>
                            {channel.label}
                        </h3>
                        <dl className="mt-3 space-y-1 text-sm leading-6 text-slate-600">
                            <div className="mt-1">
                                <dd className="font-semibold text-slate-900 text-lg">{channel.value}</dd>
                            </div>
                        </dl>
                        <a
                            href={channel.action}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-500 transition-colors"
                        >
                            Connect Now <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </div>
                )
            })}

            {/* Social Block (Hardcoded as per spec) */}
            <div className="rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 p-10 text-white sm:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                    <h3 className="text-xl font-bold font-heading">Follow us on Instagram</h3>
                    <p className="mt-2 text-purple-100">See our latest site updates and behind-the-scenes.</p>
                </div>
                <a
                    href="#"
                    className="rounded-full bg-white/20 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/30 transition-all"
                >
                    @triplemirrors
                </a>
            </div>
        </div>
    )
}
