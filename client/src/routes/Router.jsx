import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "@routes/routes";

const router = createBrowserRouter(routes, {
  future: {
    // Enable scroll restoration for better navigation experience
    v7_normalizeFormMethod: true,
  }
});

const Router = () => {
    return (
        <RouterProvider router = {router} />
    )
}

export default Router;