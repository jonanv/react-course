import { describe, test } from "vitest";
import { render } from "@testing-library/react";

import { HomePage } from "./HomePage";
import { MemoryRouter, type InitialEntry } from "react-router";


// Función auxiliar para renderizar el componente con un MemoryRouter, lo que permite simular la navegación y las rutas en un entorno de prueba. Esto es útil para componentes que dependen del enrutamiento, como HomePage, que utiliza useSearchParams para manejar los parámetros de búsqueda en la URL.
const renderHomePage = (component: React.JSX.Element, initialEntries?: InitialEntry[]) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            { component }
        </MemoryRouter>
    )
}

describe('HomePage', () => {
    test('Should render HomePage with default values', () => {
        renderHomePage(<HomePage />);
    });
    
});
