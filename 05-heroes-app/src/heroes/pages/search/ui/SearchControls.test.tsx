import { describe, expect, test } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";

import { MemoryRouter, useLocation, type InitialEntry } from "react-router";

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
    let currentLocation!: ReturnType<typeof useLocation>;

    const LocationSpy = () => {
        currentLocation = useLocation();
        return null;
    };

    const result = render(
        <MemoryRouter initialEntries={initialEntries}>
            { component }
            <LocationSpy />
        </MemoryRouter>
    );

    return {
        ...result,
        getLocation: () => currentLocation,
    };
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
        // screen.debug(input);
    });
    
    test('Should change params strength when slider is changed', () => {
        renderSearchControlWithRouter(
            <SearchControls />, 
            ['/search?name=Batman&active-accordion=advance-filters']
        );

        const slider = screen.getByRole('slider', { hidden: true });
        expect(slider.getAttribute('aria-valuenow')).toBe('0');
        
        fireEvent.keyDown(slider, { key: 'ArrowRight' });
        expect(slider.getAttribute('aria-valuenow')).toBe('1');
        
        // screen.debug(slider);
    });

    test('Should accordion be open when active-accordion is set', () => {
        const { getLocation } = renderSearchControlWithRouter(
            <SearchControls />, 
            ['/search?name=Batman']
        );

        const buttons = screen.getByTestId('action-buttons');
        const [filterButton] = within(buttons).getAllByRole('button');

        fireEvent.click(filterButton);

        expect(getLocation().search).toContain('active-accordion=advance-filters');
        expect(screen.getByText('Filtros avanzados')).toBeDefined();
    });

    test('Should accordion be open when active-accordion is set', () => {
        renderSearchControlWithRouter(
            <SearchControls />, 
            ['/search?name=Batman&active-accordion=advance-filters']
        );

        const accordion = screen.getByTestId('accordion');
        const accordionItems = accordion.querySelector('div');

        // screen.debug(accordion);

        expect(accordionItems?.getAttribute('data-open')).toBe('');
    });

    test('Should accordion be open when active-accordion is not set', () => {
        renderSearchControlWithRouter(
            <SearchControls />, 
            ['/search?name=Batman']
        );

        const accordion = screen.getByTestId('accordion');
        const accordionItems = accordion.querySelector('div');

        // screen.debug(accordion);

        expect(accordionItems?.getAttribute('data-closed')).toBe('');
    });
});
