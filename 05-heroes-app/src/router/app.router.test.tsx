import { Outlet, RouterProvider } from "react-router";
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

describe('appRouter', () => {
    test('Should be configured as expected', () => {
        expect(appRouter.routes).toMatchSnapshot();
    });
    
    test('Should render home page at root path', () => {
        render(<RouterProvider router={appRouter} />)

        screen.debug();
        expect(screen.getByTestId('home-page')).toBeDefined();
    });
    
});
