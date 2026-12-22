import { describe, expect, test } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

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

    test('Should set input value when search param name is set', () => {
        renderSearchControlWithRouter(<SearchControls />, ['/?name=Batman']);
        const input = screen.getByRole('textbox');
        // screen.debug(input);

        expect(input.getAttribute('value')).toBe('Batman');
    });
    
    test('Should set input value when input is changed and enter is pressed', () => {
        renderSearchControlWithRouter(<SearchControls />, ['/?name=Batman']);
        const input = screen.getByRole('textbox');
        
        expect(input.getAttribute('value')).toBe('Batman');
        
        fireEvent.change(input, { target: { value: 'Superman' }});
        fireEvent.keyDown(input, { key: 'Enter' });
        
        expect(input.getAttribute('value')).toBe('Superman');
        screen.debug(input);
    });
    
    
});
