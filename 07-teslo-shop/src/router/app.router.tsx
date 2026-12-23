
// Imports
import { createBrowserRouter, Navigate } from "react-router";

// Layouts components
import { ShopLayout } from "../shop/layouts/ShopLayout";
import { AdminLayout } from "../admin/layouts/AdminLayout";
import { AuthLayout } from "../auth/layouts/AuthLayout";

// Pages components
import { HomePage } from "../shop/pages/home/HomePage";
import { GenderPage } from "../shop/pages/gender/GenderPage";
import { ProductPage } from "../shop/pages/product/ProductPage";
import { DashboardPage } from "../admin/pages/dashboard/DashboardPage";
import { AdminProductPage } from "../admin/pages/product/AdminProductPage";
import { AdminProductsPage } from "../admin/pages/products/AdminProductsPage";
import { LoginPage } from "../auth/pages/login/LoginPage";
import { RegisterPage } from "../auth/pages/register/RegisterPage";


export const appRouter = createBrowserRouter([
    {
        path: '/',
        element: <ShopLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'gender',
                element: <GenderPage />
            },
            {
                path: 'product',
                element: <ProductPage />
            }
        ]
    },
    {
        path: '/admin',
        element: <AdminLayout />,
        children: [
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: 'product',
                element: <AdminProductPage />
            },
            {
                path: 'products',
                element: <AdminProductsPage />
            },
        ]
    },
    {
        path: '/auth',
        element: <AuthLayout />,
        children: [
            {
                index: true,
                element: <LoginPage />
            },
            {
                path: 'register',
                element: <RegisterPage />
            },
        ]
    },
    {
        path: '*',
        element: <Navigate to={'/'} />
    }
]);
