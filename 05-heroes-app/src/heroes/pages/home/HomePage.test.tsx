import { beforeEach, describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { MemoryRouter, type InitialEntry } from "react-router";

import { HomePage } from "./HomePage";
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FavoriteHeroContextProvider } from "@/heroes/context/FavoriteHeroContext";


// Mock del hook usePaginatedHero para controlar su comportamiento en las pruebas. Esto permite simular diferentes estados del hook (como carga, éxito o error) sin depender de la implementación real del hook ni de llamadas a la API.
vi.mock('@/heroes/hooks/usePaginatedHero');
const mockUsePaginatedHero = vi.mocked(usePaginatedHero);

mockUsePaginatedHero.mockReturnValue({
    data: [],
    isLoading: false,
    isError: false,
    isSuccess: true
} as unknown as ReturnType<typeof usePaginatedHero>);

// Configuración del QueryClient para las pruebas, deshabilitando los reintentos automáticos de consultas para evitar efectos secundarios no deseados durante las pruebas.
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false
        }
    }
});

// Función auxiliar para renderizar el componente con un MemoryRouter, lo que permite simular la navegación y las rutas en un entorno de prueba. Esto es útil para componentes que dependen del enrutamiento, como HomePage, que utiliza useSearchParams para manejar los parámetros de búsqueda en la URL.
const renderHomePage = (component: React.JSX.Element, initialEntries?: InitialEntry[]) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <FavoriteHeroContextProvider>
                <QueryClientProvider client={queryClient}>
                    { component }
                </QueryClientProvider>
            </FavoriteHeroContextProvider>
        </MemoryRouter>
    )
}

describe('HomePage', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });

    test('Should render HomePage with default values', () => {
        const { container } = renderHomePage(<HomePage />);

        // screen.debug();
        expect(container).toMatchSnapshot();
    });

    test('Should call usePaginatedHero with default values', () => {
        renderHomePage(<HomePage />);
        expect(mockUsePaginatedHero).toHaveBeenCalledWith(1, 6, 'all');
    });

    test('Should call usePaginatedHero with custom query params', () => {
        renderHomePage(<HomePage />, ['/?page=2&limit=10&category=favorites']);
        expect(mockUsePaginatedHero).toHaveBeenCalledWith(2, 10, 'favorites');
    });

    test('Should called usePagitaedHero with default page and same limit on tab clicked', () => {
        renderHomePage(<HomePage />, ['/?tab=favorites&page=2&limit=10']);
        // expect(mockUsePaginatedHero).toHaveBeenCalledWith(2, 10, 'favorites');
        
        // const [allCharactersTab, favoritesTab, heroesTab, villainsTab] = screen.getAllByRole("tab");
        const [, , , villainsTab] = screen.getAllByRole("tab");
        // screen.debug(favoritesTab);
        
        fireEvent.click(villainsTab);
        expect(mockUsePaginatedHero).toHaveBeenCalledWith(1, 10, 'villain');
    });
});
