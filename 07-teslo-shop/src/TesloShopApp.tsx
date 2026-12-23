import { RouterProvider } from "react-router";

// Imports
import { appRouter } from "./router/app.router";


export const TesloShopApp = () => {
    return (
        <RouterProvider router={appRouter}>

        </RouterProvider>
    );
};
