import { User } from 'lucide-react'

interface UserMenuProps {
    user?: { name: string; avatarUrl?: string }
    onLogout?: () => void
}

export function UserMenu({ user, onLogout }: UserMenuProps) {
    if (!user) {
        return (
            <a href="#" className="hidden lg:block text-sm font-semibold leading-6 text-white hover:text-amber-500 transition-colors">
                Client Portal <span aria-hidden="true">&rarr;</span>
            </a>
        )
    }

    return (
        <button onClick={onLogout} className="hidden lg:flex items-center gap-2">
            <span className="sr-only">Open user menu</span>
            {user.avatarUrl ? (
                <img src={user.avatarUrl} alt="" className="h-8 w-8 rounded-full bg-slate-800" />
            ) : (
                <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-amber-500 hover:text-white transition-colors">
                    <User size={16} />
                </div>
            )}
        </button>
    )
}
