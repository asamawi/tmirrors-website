export interface AppShellProps {
    children?: React.ReactNode
    navigationItems: Array<{ label: string; href: string; isActive?: boolean }>
    user?: { name: string; avatarUrl?: string }
    onNavigate?: (href: string) => void
    onLogout?: () => void
}
