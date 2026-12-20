import { describe, test } from "vitest";
import { render } from "@testing-library/react";

import { MemoryRouter, type InitialEntry } from "react-router";

import SearchPage from "./SearchPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";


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
    test('Should render SearchPage with default values', () => {
        renderSearchPage(<SearchPage />); 
    });
    

});
