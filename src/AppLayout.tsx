import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AppShell } from '@/shell/components/AppShell'

// Navigation items configuration
const NAV_ITEMS = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' },
]

export function AppLayout() {
    const location = useLocation()
    const navigate = useNavigate()

    // Determine active state
    const navigationItems = NAV_ITEMS.map(item => ({
        ...item,
        isActive: location.pathname === item.href
            || (item.href !== '/' && location.pathname.startsWith(item.href))
    }))

    return (
        <AppShell
            navigationItems={navigationItems}
            onNavigate={(href) => navigate(href)}
            onLogout={() => console.log('Logout')}
            user={undefined} // No user logged in by default
        >
            <Outlet />
        </AppShell>
    )
}
