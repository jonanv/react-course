import { Outlet } from "react-router";

// Custom Components
import { CustomHeader } from "../components/CustomHeader";
import { CustomFooter } from "../components/CustomFooter";


const ShopLayout = () => {
    return (
        <div className="min-h-screen bg-background">
            <CustomHeader />

            <Outlet />

            <CustomFooter />
        </div>
    );
};

export default ShopLayout;