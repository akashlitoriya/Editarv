import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "@routes/routes";

const router = createBrowserRouter(routes);

const Router = () => {
    return (
        <RouterProvider router = {router} />
    )
}

export default Router;