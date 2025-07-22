import AppLayout from "@common/AppLayout";
import HomePage from "@pages/Home"
import ProjectsPage from "@pages/Projects";

export const routes = [
    {
        path: '/',
        element: <AppLayout />,
        children: [
            {
                path: '',
                element: <HomePage />
            },
            {
                path: 'services',
                element: <h1>Services Page</h1>
            },
            {
                path: 'projects',
                element: <ProjectsPage />
            },
            {
                path: 'testimonials',
                element: <h1>Testimonials Page</h1>
            },
            {
                path: 'pricing',
                element: <h1>Pricing Page</h1>
            },
            {
                path: 'about',
                element: <h1>About Page</h1>
            },
            {
                path: 'contact',
                element: <h1>Contact Page</h1>
            }
        ]
    }
]