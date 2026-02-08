import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '@/AppLayout'
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { ProjectDetailPage } from '@/pages/ProjectDetailPage'
import { ContactPage } from '@/pages/ContactPage'

export const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            {
                path: '/',
                element: <HomePage />,
            },
            {
                path: '/about',
                element: <AboutPage />,
            },
            {
                path: '/services',
                element: <ServicesPage />,
            },
            {
                path: '/projects',
                element: <ProjectsPage />,
            },
            {
                path: '/projects/:id',
                element: <ProjectDetailPage />,
            },
            {
                path: '/contact',
                element: <ContactPage />,
            },
        ],
    },
])
