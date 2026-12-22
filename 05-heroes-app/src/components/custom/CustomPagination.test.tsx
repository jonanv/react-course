import { describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { CustomPagination } from "./CustomPagination";
import { MemoryRouter, type InitialEntry } from "react-router";
import type { PropsWithChildren } from "react";


// Mock del componente Button para evitar dependencias externas y centrarse en las pruebas del componente CustomPagination. Esto permite controlar el comportamiento del botón y verificar que se renderiza correctamente sin depender de la implementación real del componente Button.
vi.mock("../ui/button", () => ({
    Button: ({ children, ...props }: PropsWithChildren) => (
        <button { ...props }>{ children }</button>
    )
}));

// Función auxiliar para renderizar el componente con un MemoryRouter, lo que permite simular la navegación y las rutas en un entorno de prueba. Esto es útil para componentes que dependen del enrutamiento, como CustomPagination, que utiliza useSearchParams para manejar los parámetros de búsqueda en la URL.
const renderWithRouter = (component: React.JSX.Element, initialEntries?: InitialEntry[]) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            { component }
        </MemoryRouter>
    );
}

describe('CustomPagination', () => {
    test('Should render component with default values', () => {
        renderWithRouter(<CustomPagination totalPages={5} />);
        // screen.debug();

        expect(screen.getByText('Anterior')).toBeDefined();
        expect(screen.getByText('Siguiente')).toBeDefined();

        expect(screen.getByText('1')).toBeDefined();
        expect(screen.getByText('2')).toBeDefined();
        expect(screen.getByText('3')).toBeDefined();
        expect(screen.getByText('4')).toBeDefined();
        expect(screen.getByText('5')).toBeDefined();
    });

    test('Should disabled previous button when page is 1', () => {
        renderWithRouter(<CustomPagination totalPages={5} />);
        
        const previousButton = screen.getByText('Anterior');
        // screen.debug(previousButton);
        expect(previousButton.getAttributeNames()).toContain('disabled');
    });

    test('Should disabled next button when we are in the last page', () => {
        renderWithRouter(<CustomPagination totalPages={5} />, ['/?page=5']);
        
        const nextButton = screen.getByText('Siguiente');
        // screen.debug(nextButton);
        expect(nextButton.getAttributeNames()).toContain('disabled');
    });

    test('Should disabled button 3 when we are in page 3', () => {
        renderWithRouter(<CustomPagination totalPages={10} />, ['/?page=3']);
        
        const button2 = screen.getByText('2');
        const button3 = screen.getByText('3');
        // screen.debug(button2);
        // screen.debug(button3);
        expect(button2.getAttribute('variant')).toBe('outline');
        expect(button3.getAttribute('variant')).toBe('default');
    });

    test('Should change page when click on number button', () => {
        renderWithRouter(<CustomPagination totalPages={5} />, ['/?page=3']);
        
        const button2 = screen.getByText('2');
        const button3 = screen.getByText('3');
        // screen.debug(button2);
        // screen.debug(button3);
        expect(button2.getAttribute('variant')).toBe('outline');
        expect(button3.getAttribute('variant')).toBe('default');
        
        fireEvent.click(button2);
        expect(button2.getAttribute('variant')).toBe('default');
        expect(button3.getAttribute('variant')).toBe('outline');
    });
    
});
