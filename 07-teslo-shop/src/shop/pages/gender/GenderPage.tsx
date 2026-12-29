import { useParams } from "react-router";

// Custom Components
import { CustomJumbotron } from "@/shop/components/CustomJumbotron";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { ProductsGrid } from "@/shop/components/ProductsGrid";

// Mocks
import { products } from "@/mocks/products.mock";


export const GenderPage = () => {

    const { gender } = useParams();
    const genderLabel: string = gender === 'men' ? 'Hombres' 
                            : gender === 'women' ? 'Mujeres'
                            : 'Niños';

    return (
        <>
            <CustomJumbotron title={`Productos para ${ genderLabel }`} />

            <ProductsGrid products={products} />

            <CustomPagination totalPages={8} siblings={1} jump={5} />
        </>
    );
};
