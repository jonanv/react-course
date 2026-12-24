import { useSearchParams } from "react-router";

// UI Components
import { Button } from "@/components/ui/button";

// Interface
import type { Category } from "../interfaces/category.interface";

interface Props {
    title: string;
    categories: Category[];
    paramKey: "category" | "size" | "color";
};

export const CategoryGrid = ({ title, categories, paramKey }: Props) => {

    const [searchParams, setSearchParams] = useSearchParams();
    const selected = searchParams.get(paramKey);

    const handleChange = (value: string) => {
        setSearchParams((prev) => {
            const params = new URLSearchParams(prev);
            
            // Si haces clic en el que ya está activo, se quita el filtro
            if (params.get(paramKey) === value) {
                params.delete(paramKey);
            } else {
                params.set(paramKey, value);
            }

            return params;
        });
    };

    return (
        <>
            {/* Sizes */}
            <div className="space-y-4">
                <h4 className="font-medium">{ title }</h4>
                <div className="grid grid-cols-3 gap-2">
                    {categories.map((category) => {
                        const value = String(category.id);

                        return (
                            <Button
                                key={category.id}
                                variant={selected === value ? "default" : "outline"}
                                size="sm"
                                className="h-8"
                                onClick={() => handleChange(value)}
                            >
                                {category.label}
                            </Button>
                        )
                    })};
                </div>
            </div>
        </>
    );
};
