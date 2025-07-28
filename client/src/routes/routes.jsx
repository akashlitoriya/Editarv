import AppLayout from "@common/AppLayout";
import HomePage from "@pages/Home"
import ProjectsPage from "@pages/Projects";
import CGI from "@pages/CGI";
import Service from "@pages/Service";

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
                element: <Service />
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
            },
            {
                path: 'projects/video-editing',
                element: <CGI />
            },
            {
                path: 'projects/cgi',
                element: <CGI />
            },
            {
                path: 'projects/motion-graphics',
                element: <CGI />
            }
        ]
    }
]