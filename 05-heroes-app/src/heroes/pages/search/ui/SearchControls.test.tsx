import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";

import { MemoryRouter, type InitialEntry } from "react-router";

import { SearchControls } from "./SearchControls";


if (typeof window.ResizeObserver === 'undefined') {
    class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
    }
    window.ResizeObserver = ResizeObserver;
}

const renderSearchControlWithRouter = (component: React.JSX.Element, initialEntries?: InitialEntry[]) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            { component }
        </MemoryRouter>
    )
}

describe('SearchControls', () => {
    test('Should render SearchControl with default values', () => {
        const { container } = renderSearchControlWithRouter(<SearchControls />);
        // screen.debug(container);
        expect(container).toMatchSnapshot();
    });
    
});
