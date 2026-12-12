import { describe, test } from "vitest";
import { render } from "@testing-library/react";
import { HomePage } from "./HomePage";


describe('HomePage', () => {
    test('Should render HomePage with default values', () => {
        render(<HomePage />);
    });
    
});
