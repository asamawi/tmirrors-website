import { MainNav } from './MainNav'

export interface AppShellProps {
    children?: React.ReactNode
    navigationItems: Array<{ label: string; href: string; isActive?: boolean }>
    user?: { name: string; avatarUrl?: string }
    onNavigate?: (href: string) => void
    onLogout?: () => void
}

export function AppShell(props: AppShellProps) {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 flex flex-col">
            <MainNav {...props} />
            <main className="flex-1">
                {props.children}
            </main>

            {/* Simple Footer for Shell Preview Context */}
            <footer className="bg-slate-900 border-t border-white/10 py-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="flex justify-between items-center text-slate-400 text-sm">
                        <p>&copy; {new Date().getFullYear()} Triple Mirrors Contracting Co. All rights reserved.</p>
                        <div className="flex gap-4">
                            <span>Privacy Policy</span>
                            <span>Terms of Service</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
