import { describe, test } from "vitest";
import { render } from "@testing-library/react";

import { MemoryRouter } from "react-router";

import SearchPage from "./SearchPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";


const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false
        }
    }
});

const renderSearchPage = (component: React.JSX.Element) => {
    return render(
        <MemoryRouter>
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
