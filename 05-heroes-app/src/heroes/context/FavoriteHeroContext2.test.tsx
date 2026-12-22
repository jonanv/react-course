import { use } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

import { FavoriteHeroContext, FavoriteHeroContextProvider } from "./FavoriteHeroContext";

import type { Hero } from "../interfaces/hero.interface";


const mockHero = {
    id: '1',
    name: 'batman',
} as Hero;

const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    clear: vi.fn()
}

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock
});

const TestComponent = () => {
    const { favorites, favoritCount, isFavorite, toggleFavorite } = use(FavoriteHeroContext);

    return (
        <div>
            <div data-testid="favorite-count">{ favoritCount }</div>
            <div data-testid="favorite-list">
                { 
                    favorites.map((hero: Hero) => (
                        <div key={hero.id} data-testid={`hero-${ hero.id }`}>
                            { hero.name }
                        </div>
                    ))
                }
            </div>
            <button data-testid="toggle-favorite"
                onClick={() => toggleFavorite(mockHero)}>
                Toggle Favorite
            </button>
            <div data-testid="is-favorite">
                { isFavorite(mockHero).toString() }
            </div>
        </div>
    );
};

const renderContextTest = () => {
    return render(
        <FavoriteHeroContextProvider>
            <TestComponent />
        </FavoriteHeroContextProvider>
    );
}

describe('FavoriteHeroContext', () => {

    // Limpiar el almacenamiento local antes de cada prueba
    beforeEach(() => {
        localStorage.clear();
    });

    test('Should initialize with default values', () => {
        renderContextTest();

        // screen.debug();

        expect(screen.getByTestId('favorite-count').textContent).toBe('0');
        expect(screen.getByTestId('favorite-list').children).toHaveLength(0);
    });

    test('Should add hero to favorites when toggleFavorite is called with new Hero', () => {
        renderContextTest();

        const button = screen.getByTestId('toggle-favorite');
        fireEvent.click(button);

        // screen.debug();
        // console.log(localStorage.getItem('favorites'));

        expect(screen.getByTestId('favorite-count').textContent).toBe('1');
        expect(screen.getByTestId('is-favorite').textContent).toBe('true');
        expect(screen.getByTestId('hero-1').textContent).toBe('batman');

        // expect(localStorage.getItem('favorites')).toBe('[{"id":"1","name":"batman"}]');

        expect(localStorageMock.setItem).toHaveBeenCalled();
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
            'favorites', 
            '[{\"id\":\"1\",\"name\":\"batman\"}]'
        );
    });

    test('Should remove hero from favorites when toggleFavorite is called', () => {
        localStorageMock.getItem.mockReturnValue(JSON.stringify([mockHero]));
        renderContextTest();

        expect(screen.getByTestId('favorite-count').textContent).toBe('1');
        expect(screen.getByTestId('is-favorite').textContent).toBe('true');
        expect(screen.getByTestId('hero-1').textContent).toBe('batman');
        expect(localStorageMock.setItem).toHaveBeenCalled();
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
            'favorites',
            '[{\"id\":\"1\",\"name\":\"batman\"}]'
        );

        const button = screen.getByTestId('toggle-favorite');
        fireEvent.click(button);

        // screen.debug();
        // console.log(localStorage.getItem('favorites'));

        expect(screen.getByTestId('favorite-count').textContent).toBe('0');
        expect(screen.getByTestId('is-favorite').textContent).toBe('false');
        expect(screen.queryByTestId('hero-1')).toBeNull();
        expect(localStorageMock.setItem).toHaveBeenCalled();
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
            'favorites',
            '[]'
        );
    });
    
});
