import AppLayout from "@common/AppLayout";
import LandingPage from "@pages/LandingPage";
import CGI from "@pages/CGI";

export const routes = [
    {
        path: '/',
        element: <AppLayout />,
        children: [
            {
                path: '',
                element: <LandingPage />
            },
            {
                path: 'projects/video-editing',
                element: <CGI />
            },
            {
                path: 'projects/personal-projects',
                element: <CGI />
            },
            {
                path: 'projects/motion-graphics',
                element: <CGI />
            }
        ]
    }
]