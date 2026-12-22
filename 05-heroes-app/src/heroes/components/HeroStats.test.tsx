import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";

// Imports
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HeroStats } from "./HeroStats";
import { useHeroSummary } from "../hooks/useHeroSummary";
import type { SummaryInformationResponse } from "../interfaces/summary-information.response";
import { FavoriteHeroContextProvider } from "../context/FavoriteHeroContext";
import type { Hero } from "../interfaces/hero.interface";


// Mock del hook useHeroSummary para controlar su comportamiento en las pruebas
vi.mock('../hooks/useHeroSummary');
const mockUseHeroSummary = vi.mocked(useHeroSummary);

// Prepara un proveedor personalizado para envolver el componente con QueryClientProvider
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false
        }
    }
})

// Función para renderizar el componente HeroStats con el proveedor de QueryClient
const renderHeroStats = (mockData?: Partial<SummaryInformationResponse>) => {

    if (mockData) {
        mockUseHeroSummary.mockReturnValue({
            data: mockData,
        } as unknown as ReturnType<typeof useHeroSummary>);
    } else {
        mockUseHeroSummary.mockReturnValue({
            data: undefined,
        } as unknown as ReturnType<typeof useHeroSummary>);
    }

    return render(
        <QueryClientProvider client={queryClient}>
            <FavoriteHeroContextProvider>
                <HeroStats />
            </FavoriteHeroContextProvider>
        </QueryClientProvider>
    );
}

const mockHero: Hero = {
    "id": "1",
    "name": "Clark Kent",
    "slug": "clark-kent",
    "alias": "Superman",
    "powers": [
        "Súper fuerza",
        "Vuelo",
        "Visión de calor",
        "Visión de rayos X",
        "Invulnerabilidad",
        "Súper velocidad"
    ],
    "description": "El Último Hijo de Krypton, protector de la Tierra y símbolo de esperanza para toda la humanidad.",
    "strength": 10,
    "intelligence": 8,
    "speed": 9,
    "durability": 10,
    "team": "Liga de la Justicia",
    "image": "1.jpeg",
    "firstAppearance": "1938",
    "status": "Active",
    "category": "Hero",
    "universe": "DC"
};

const mockSummaryData: SummaryInformationResponse = {
    "totalHeroes": 25,
    "strongestHero": {
        "id": "1",
        "name": "Clark Kent",
        "slug": "clark-kent",
        "alias": "Superman",
        "powers": [
            "Súper fuerza",
            "Vuelo",
            "Visión de calor",
            "Visión de rayos X",
            "Invulnerabilidad",
            "Súper velocidad"
        ],
        "description": "El Último Hijo de Krypton, protector de la Tierra y símbolo de esperanza para toda la humanidad.",
        "strength": 10,
        "intelligence": 8,
        "speed": 9,
        "durability": 10,
        "team": "Liga de la Justicia",
        "image": "1.jpeg",
        "firstAppearance": "1938",
        "status": "Active",
        "category": "Hero",
        "universe": "DC"
    },
    "smartestHero": {
        "id": "2",
        "name": "Bruce Wayne",
        "slug": "bruce-wayne",
        "alias": "Batman",
        "powers": [
            "Artes marciales",
            "Habilidades de detective",
            "Tecnología avanzada",
            "Sigilo",
            "Genio táctico"
        ],
        "description": "El Caballero Oscuro de Ciudad Gótica, que utiliza el miedo como arma contra el crimen y la corrupción.",
        "strength": 6,
        "intelligence": 10,
        "speed": 6,
        "durability": 7,
        "team": "Liga de la Justicia",
        "image": "2.jpeg",
        "firstAppearance": "1939",
        "status": "Active",
        "category": "Hero",
        "universe": "DC"
    },
    "heroCount": 18,
    "villainCount": 7
};

describe('HeroStats', () => {
    test('Should render component with default values', () => {
        const { container } = renderHeroStats();

        // screen.debug();

        expect(screen.getByText('Loading...')).toBeDefined();
        expect(container).toMatchSnapshot();
    });

    test('Should render HeroStats with mock information', () => {
        const { container } = renderHeroStats(mockSummaryData);

        // screen.debug();

        expect(screen.getByText('Total de personajes')).toBeDefined();
        expect(screen.getByText('Favoritos')).toBeDefined();
        expect(screen.getByText('El más fuerte')).toBeDefined();
        expect(screen.getByText('El más inteligente')).toBeDefined();
        expect(container).toMatchSnapshot();
    });
    
    test('Should change the percentage of favorites when a hero to added to favorites', () => {
        localStorage.setItem('favorites', JSON.stringify([mockHero]));

        renderHeroStats(mockSummaryData);

        const favoritePercentageElement = screen.getByTestId('favorite-percentage');
        expect(favoritePercentageElement.innerHTML).toContain('4.00%');

        screen.debug(favoritePercentageElement);
        
        const favoriteCountElement = screen.getByTestId('favorite-count');
        expect(favoriteCountElement.innerHTML).toContain('1');
        
        screen.debug(favoriteCountElement);
    });
    
});
