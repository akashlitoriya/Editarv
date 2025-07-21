import AppLayout from "@common/AppLayout";

export const routes = [
    {
        path: '/',
        element: <AppLayout />,
        children: [
            {
                path: '',
                element: <h1 className="">Home Page</h1>
            },
            {
                path: 'services',
                element: <h1>Services Page</h1>
            },
            {
                path: 'projects',
                element: <h1>Projects Page</h1>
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