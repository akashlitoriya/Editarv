import AppLayout from "@common/AppLayout";
import HomePage from "@pages/Home"
import ProjectsPage from "@pages/Projects";
import CGI from "@pages/CGI";
import Service from "@pages/Service";
import PricingPage from "@pages/Pricing";
import ContactPage from "@pages/Contact";
import AboutPage from "@pages/About";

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
                element: <PricingPage />
            },
            {
                path: 'about',
                element: <AboutPage />
            },
            {
                path: 'contact',
                element: <ContactPage />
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