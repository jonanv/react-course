import { beforeEach, describe, expect, test, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";

import { MemoryRouter, type InitialEntry } from "react-router";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { Hero } from "@/heroes/interfaces/hero.interface";
import { searchHeroesAction } from "@/heroes/actions/search-heroes.action";
import SearchPage from "./SearchPage";


vi.mock('@/heroes/actions/search-heroes.action');
const mockSearchHeroesAction = vi.mocked(searchHeroesAction);

vi.mock('@/components/custom/CustomJumbotron', () => ({
    CustomJumbotron: () => <div data-testid="custom-jumbotron"></div>,
}));

vi.mock('@/heroes/components/HeroGrid', () => ({
    HeroGrid: ({ heroes }: { heroes: Hero[] }) => <div data-testid="hero-grid">
        {
            heroes.map((hero: Hero) => (
                <div key={hero.id}>
                    { hero.name }
                </div>
            ))
        }
    </div>,
}));

vi.mock('./ui/SearchControls', () => ({
    SearchControls: () => <div data-testid="search-controls"></div>,
}));

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false
        }
    }
});

const renderSearchPage = (component: React.JSX.Element, initialEntries?: InitialEntry[]) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <QueryClientProvider client={queryClient}>
                { component }
            </QueryClientProvider>
        </MemoryRouter>
    )
}

describe('SearchPage', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });

    test('Should render SearchPage with default values', () => {
        const { container } = renderSearchPage(<SearchPage />);
        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: "",
            strength: "",
        });

        expect(container).toMatchSnapshot();

        // screen.debug();
    });
    
    test('Should call search action with name parameter', () => {
        const { container } = renderSearchPage(<SearchPage />, ['/search?name=superman']);
        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: "superman",
            strength: "",
        });

        expect(container).toMatchSnapshot();

        // screen.debug();
    });

    test('Should call search action with strength parameter', () => {
        const { container } = renderSearchPage(<SearchPage />, ['/search?strength=5']);
        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: "",
            strength: "5",
        });

        expect(container).toMatchSnapshot();

        // screen.debug();
    });

    test('Should call search action with name and strength parameter', () => {
        const { container } = renderSearchPage(<SearchPage />, ['/search?name=batman&strength=8']);
        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: "batman",
            strength: "8",
        });

        expect(container).toMatchSnapshot();

        // screen.debug();
    });

    test('Should render HeroGrid with search results', async () => {
        const mockHeroes = [
            { id: "1", name: "Clark Kent" } as unknown as Hero,
            { id: "2", name: "Bruce Weyne" } as unknown as Hero
        ];

        mockSearchHeroesAction.mockResolvedValue(mockHeroes);

        renderSearchPage(<SearchPage />);

        await waitFor(() => {
            expect(screen.getByText('Clark Kent')).toBeDefined();
            expect(screen.getByText('Bruce Weyne')).toBeDefined();
        });

        // const HeroGridContainer = screen.getAllByTestId('hero-grid');
        // screen.debug(HeroGridContainer);
    });
    
});
