import { useSearchParams } from "react-router";

// UI Components
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

// Custom Components
import { CategoryGrid } from "./CategoryGrid";

// Interfaces
import type { Category } from "../interfaces/category.interface";


export const FilterSidebar = () => {

    const [searchParams, setSearchParams] = useSearchParams();
    const currentPrice = searchParams.get('price') || 'any';

    const categories: Category[] = [
        { id: "tshirts", label: "Camisetas", count: 12 },
        { id: "hoodies", label: "Sudaderas", count: 8 },
        { id: "jackets", label: "Chaquetas", count: 6 },
        { id: "accessories", label: "Accesorios", count: 15 },
    ];

    const sizes: Category[] = [
        { id: "xs", label: "XS" },
        { id: "s", label: "S" },
        { id: "m", label: "M" },
        { id: "l", label: "L" },
        { id: "xl", label: "XL" },
        { id: "xxl", label: "XXL" },
    ];

    const colors: Category[] = [
        { id: "black", label: "Negro", color: "bg-black" },
        { id: "white", label: "Blanco", color: "bg-white border" },
        { id: "grey", label: "Gris", color: "bg-gray-400" },
        { id: "navy", label: "Azul Marino", color: "bg-blue-900" },
    ];

    const handlePriceChange = (value: string) => {
        setSearchParams((prev) => {
            const params = new URLSearchParams(prev);
            params.delete("page"); // vuelve a la primera página
            params.set('price', value.toString());
            return params;
        });
    }

    return (
        <div className="w-64 space-y-6">
            <div>
                <h3 className="font-semibold text-lg mb-4">Filtros</h3>
            </div>

            {/* Sizes */}
            <CategoryGrid title="Tallas" categories={sizes} paramKey="size" />

            <Separator />
            
            {/* Categories */}
            <CategoryGrid title="Categorías" categories={categories} paramKey="category" />

            <Separator />
            
            {/* Colors */}
            <CategoryGrid title="Colores" categories={colors} paramKey="color" />

            <Separator />

            {/* Price Range */}
            <div className="space-y-4">
                <h4 className="font-medium">Precio</h4>
                <RadioGroup defaultValue="" className="space-y-3"
                    value={ currentPrice }
                    onValueChange={ (value) => handlePriceChange(value) }>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="any" id="priceAny" />
                        <Label htmlFor="priceAny" className="text-sm cursor-pointer">Cualquier precio</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="0-50" id="price1" />
                        <Label htmlFor="price1" className="text-sm cursor-pointer">$0 - $50</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="50-100" id="price2" />
                        <Label htmlFor="price2" className="text-sm cursor-pointer">$50 - $100</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="100-200" id="price3" />
                        <Label htmlFor="price3" className="text-sm cursor-pointer">$100 - $200</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="200+" id="price4" />
                        <Label htmlFor="price4" className="text-sm cursor-pointer">$200+</Label>
                    </div>
                </RadioGroup>
            </div>
        </div>
    );
};