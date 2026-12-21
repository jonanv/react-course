import { beforeEach, describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import { MemoryRouter, type InitialEntry } from "react-router";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { searchHeroesAction } from "@/heroes/actions/search-heroes.action";
import SearchPage from "./SearchPage";


vi.mock('@/heroes/actions/search-heroes.action');
const mockSearchHeroesAction = vi.mocked(searchHeroesAction);

vi.mock('@/components/custom/CustomJumbotron', () => ({
    CustomJumbotron: () => <div data-testid="custom-jumbotron"></div>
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

        screen.debug();
    });
});
