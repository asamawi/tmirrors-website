import { AppShell } from './components/AppShell'

// Google Fonts Import
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;700&family=Inter:wght@400;500;600&family=JetBrains+Mono&display=swap';
fontLink.rel = 'stylesheet';
document.head.appendChild(fontLink);

export default function ShellPreview() {
    const navigationItems = [
        { label: 'Home', href: '/', isActive: true },
        { label: 'About', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Projects', href: '/projects' },
        { label: 'Contact', href: '/contact' },
    ]

    const user = undefined // Simulating non-logged-in visitor

    return (
        <AppShell
            navigationItems={navigationItems}
            user={user}
            onNavigate={(href) => console.log('Navigate to:', href)}
            onLogout={() => console.log('Logout')}
        >
            <div className="relative isolate px-6 pt-14 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl font-heading">
                            MEP Solutions... <span className="text-amber-500">Since 1982</span>
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300 font-body">
                            Triple Mirrors Contracting Co. provides high-quality mechanical, electrical, and plumbing solutions for cinemas, business centers, and residential complexes across Saudi Arabia.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <a href="#" className="rounded-md bg-amber-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500">
                                View Our Projects
                            </a>
                            <a href="#" className="text-sm font-semibold leading-6 text-slate-900 dark:text-white">
                                Learn more <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    )
}
