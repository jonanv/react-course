import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import { CustomPagination } from "./CustomPagination";
import { MemoryRouter } from "react-router";
import type { PropsWithChildren } from "react";


// Mock del componente Button para evitar dependencias externas y centrarse en las pruebas del componente CustomPagination. Esto permite controlar el comportamiento del botón y verificar que se renderiza correctamente sin depender de la implementación real del componente Button.
vi.mock("../ui/button", () => ({
    Button: ({ children, ...props }: PropsWithChildren) => (
        <button { ...props }>{ children }</button>
    )
}));

// Función auxiliar para renderizar el componente con un MemoryRouter, lo que permite simular la navegación y las rutas en un entorno de prueba. Esto es útil para componentes que dependen del enrutamiento, como CustomPagination, que utiliza useSearchParams para manejar los parámetros de búsqueda en la URL.
const renderWithRouter = (component: React.JSX.Element) => {
    return render(
        <MemoryRouter>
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
        // screen.debug();

        const previousButton = screen.getByText('Anterior');
        expect(previousButton.getAttributeNames()).toContain('disabled');
    });
    
});
