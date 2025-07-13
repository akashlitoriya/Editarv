import { createBrowserRouter, RouterProvider } from "react-router";
import Routes from "./Routes";

const router = createBrowserRouter(Routes);

const Router = () => {
    return (
        <RouterProvider router={router} />
    );
};

export default Router;

