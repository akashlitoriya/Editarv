import AppLayout from "@/common/AppLayout"
import Login from "@/common/Login";
import SecuredRoute from "@/common/SecuredRoute";
import Home from "@/pages/Home";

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
            }
        ]
    }
];

export default Routes;