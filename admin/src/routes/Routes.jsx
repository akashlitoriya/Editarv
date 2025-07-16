import AppLayout from "@/common/AppLayout"
import Login from "@/common/Login";
import SecuredRoute from "@/common/SecuredRoute";
import CreateProject from "@/pages/CreateProject";
import Home from "@/pages/Home";
import ListProjects from "@/pages/ListProjects";

const Routes = [
    {
        path: "/",
        element: <AppLayout />,
        children: [
            {
                path:"",
                element: (
                    <SecuredRoute>
                        <Home />
                    </SecuredRoute>
                )
            },
            {
                path: "login",
                element: <Login />
            },
            {
                path: "/create-project",
                element: (
                    <SecuredRoute>
                        <CreateProject />
                    </SecuredRoute>
                )
            },
            {
                path: "projects",
                element: <ListProjects />
            }
        ]
    }
];

export default Routes;