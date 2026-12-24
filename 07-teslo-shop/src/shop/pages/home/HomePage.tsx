// UI Components
import { Button } from "@/components/ui/button";

// Custom Components
import { CustomJumbotron } from "@/shop/components/CustomJumbotron";


export const HomePage = () => {
    return (
        <>
            <CustomJumbotron title="Estilo Tesla"/>

            <Button>Hola Mundo!</Button>
        </>
    );
};
