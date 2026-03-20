import logo from '@/assets/tmirrors-logo.png'
import { Menu, X, User } from 'lucide-react'
import { useState } from 'react'
import type { AppShellProps } from './types'

export function MainNav({
    navigationItems,
    user,
    onNavigate,
    onLogout
}: AppShellProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md shadow-sm">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

                {/* Logo */}
                <div className="flex lg:flex-1">
                    <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2" onClick={(e) => { e.preventDefault(); onNavigate?.('/'); }}>
                        <img className="h-10 w-auto" src={logo} alt="Triple Mirrors" />
                    </a>
                </div>

                {/* Desktop Nav */}
                <div className="hidden lg:flex lg:gap-x-12">
                    {navigationItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            onClick={(e) => { e.preventDefault(); onNavigate?.(item.href); }}
                            className={`text-sm font-semibold leading-6 transition-colors font-body ${item.isActive
                                ? 'text-amber-600'
                                : 'text-slate-600 hover:text-amber-600'
                                }`}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>

                {/* Desktop Actions */}
                <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-4">
                    {/* Quote Action */}
                    <button
                        onClick={() => onNavigate?.('/contact')}
                        className="rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 transition-all"
                    >
                        Get a Quote
                    </button>

                    {/* User Menu / Client Login */}
                    <div className="border-l border-slate-200 pl-4">
                        {user ? (
                            <button onClick={onLogout} className="flex items-center gap-2 text-sm font-semibold leading-6 text-slate-900">
                                <span className="sr-only">Open user menu</span>
                                {user.avatarUrl ? (
                                    <img src={user.avatarUrl} alt="" className="h-8 w-8 rounded-full bg-slate-100" />
                                ) : (
                                    <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-amber-600">
                                        <User size={16} />
                                    </div>
                                )}
                            </button>
                        ) : (
                            <a href="#" className="text-sm font-semibold leading-6 text-slate-900 hover:text-amber-600 transition-colors">
                                Client Portal <span aria-hidden="true">&rarr;</span>
                            </a>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <div className="flex lg:hidden">
                    <button
                        type="button"
                        className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-slate-700 hover:text-slate-900"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <span className="sr-only">Open main menu</span>
                        <Menu className="h-6 w-6" aria-hidden="true" />
                    </button>
                </div>
            </div>

            {/* Mobile Menu Drawer */}
            {isMobileMenuOpen && (
                <div className="lg:hidden" role="dialog" aria-modal="true">
                    <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
                    <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-slate-900/10 shadow-xl">
                        <div className="flex items-center justify-between">
                            <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2" onClick={(e) => { e.preventDefault(); onNavigate?.('/'); setIsMobileMenuOpen(false); }}>
                                <img className="h-8 w-auto" src={logo} alt="Triple Mirrors" />
                            </a>
                            <button
                                type="button"
                                className="-m-2.5 rounded-md p-2.5 text-slate-700 hover:text-slate-900"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <span className="sr-only">Close menu</span>
                                <X className="h-6 w-6" aria-hidden="true" />
                            </button>
                        </div>
                        <div className="mt-6 flow-root">
                            <div className="-my-6 divide-y divide-slate-100">
                                <div className="space-y-2 py-6">
                                    {navigationItems.map((item) => (
                                        <a
                                            key={item.label}
                                            href={item.href}
                                            onClick={(e) => { e.preventDefault(); onNavigate?.(item.href); setIsMobileMenuOpen(false); }}
                                            className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 font-body hover:bg-slate-50 ${item.isActive ? 'text-amber-600' : 'text-slate-900'
                                                }`}
                                        >
                                            {item.label}
                                        </a>
                                    ))}
                                </div>
                                <div className="py-6 space-y-4">
                                    <button
                                        onClick={() => { onNavigate?.('/contact'); setIsMobileMenuOpen(false); }}
                                        className="w-full rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-400"
                                    >
                                        Get a Quote
                                    </button>
                                    {user ? (
                                        <div className="flex items-center gap-3 px-3 py-2.5">
                                            {user.avatarUrl ? (
                                                <img src={user.avatarUrl} alt="" className="h-8 w-8 rounded-full" />
                                            ) : (
                                                <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-amber-600">
                                                    <User size={16} />
                                                </div>
                                            )}
                                            <span className="text-slate-900 font-semibold">{user.name}</span>
                                            <button onClick={onLogout} className="text-sm text-slate-500 hover:text-slate-900 ml-auto">Logout</button>
                                        </div>
                                    ) : (
                                        <a href="#" className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-slate-900 hover:bg-slate-50">
                                            Client Portal
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}
