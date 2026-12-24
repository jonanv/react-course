// UI Components

// Custom Components
import { CustomJumbotron } from "@/shop/components/CustomJumbotron";
import { CustomPagination } from "@/components/custom/CustomPagination";


export const HomePage = () => {
    return (
        <>
            <CustomJumbotron title="Estilo Tesla" />

            <CustomPagination totalPages={8} siblings={1} jump={5} />
        </>
    );
};
