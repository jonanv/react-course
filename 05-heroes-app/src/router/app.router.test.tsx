import { createMemoryRouter, Outlet, RouterProvider, useParams } from "react-router";
import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import { appRouter } from "./app.router";


// Mocking del componente HomePage para que no se renderice el componente real y podamos testear el router sin depender de la implementación del HomePage. Esto es útil para pruebas unitarias donde queremos aislar el comportamiento del router.
vi.mock('@/heroes/layouts/HeroesLayout', () => ({
    HeroesLayout: () => <div data-testid="heroes-layout">
        <Outlet />
    </div>
}));

vi.mock('@/heroes/pages/home/HomePage', () => ({
    HomePage: () => <div data-testid="home-page"></div>
}));

// Mocking del componente HeroPage con un comportamiento simulado que utiliza useParams para obtener el parámetro idSlug de la URL y mostrarlo en el contenido del componente. Esto nos permite verificar que la ruta se está resolviendo correctamente y que los parámetros se están pasando como se espera.
vi.mock('@/heroes/pages/hero/HeroPage', () => ({
    HeroPage: () => {
        const { idSlug = '' } = useParams();

        return (
            <div data-testid="hero-page">
                HeroPage - { idSlug }
            </div>
        )
    }
}));

// Mocking del componente SearchPage con lazy loading para que podamos testear la carga del componente de manera asíncrona. Esto nos permite verificar que el router está manejando correctamente las rutas y que el componente se está cargando como se espera.
vi.mock('@/heroes/pages/search/SearchPage', () => ({
    default: () => <div data-testid="search-page"></div>
}));

vi.mock('@/admin/pages/AdminPage', () => ({
    default: () => <div data-testid="admin-page"></div>
}));

describe('appRouter', () => {
    test('Should be configured as expected', () => {
        expect(appRouter.routes).toMatchSnapshot();
    });
    
    test('Should render home page at root path', () => {
        // Simular la navegación a la ruta raíz ("/") y renderizar el componente correspondiente. Se utiliza createMemoryRouter para crear un router en memoria que nos permite controlar las rutas y entradas iniciales para las pruebas.
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/'],
        });

        render(<RouterProvider router={router} />);

        // screen.debug();
        expect(screen.getByTestId('home-page')).toBeDefined();
    });

    test('Should render hero page at /heroes/:idSlug path', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/heroes/clark-kent'],
        });

        render(<RouterProvider router={router} />);

        // screen.debug();
        expect(screen.getByTestId('hero-page').innerHTML).toContain('clark-kent');
    });

    test('Should render search page at /search path with lazy loading', async () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/search'],
        });

        render(<RouterProvider router={router} />);

        expect(await screen.findByTestId('search-page')).toBeDefined();
        // screen.debug();
    });

    test('Should redirect to home page unknown routes', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/otra-pagina-rara'],
        });

        render(<RouterProvider router={router} />);

        expect(screen.getByTestId('home-page')).toBeDefined();
        // screen.debug();
    });

    test('Should render admin page path', async () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/admin'],
        });

        render(<RouterProvider router={router} />);

        expect(await screen.findByTestId('admin-page')).toBeDefined();
        // screen.debug();
    });
    
});
