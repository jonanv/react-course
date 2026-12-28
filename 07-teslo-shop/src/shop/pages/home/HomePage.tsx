// UI Components

// Custom Components
import { CustomJumbotron } from "@/shop/components/CustomJumbotron";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { ProductsGrid } from "@/shop/components/ProductsGrid";

// Mocks
import { products } from "@/mocks/products.mock";


export const HomePage = () => {
    return (
        <>
            <CustomJumbotron title="Productos para Todos" />

            <ProductsGrid products={products} />

            <CustomPagination totalPages={8} siblings={1} jump={5} />
        </>
    );
};
