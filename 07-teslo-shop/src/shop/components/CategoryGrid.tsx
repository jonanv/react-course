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
    const selected = searchParams.getAll(paramKey); // ["s", "xl"]

    const handleChange = (value: string) => {
        setSearchParams((prev) => {
            const params = new URLSearchParams(prev);
            const current = params.getAll(paramKey);
            
            // Si ya estaba, lo quita; si no, lo agrega
            const next = current.includes(value)
                ? current.filter((item) => item !== value)
                : [...current, value];

            params.delete(paramKey);
            next.forEach((item) => params.append(paramKey, item));
            params.delete("page"); // vuelve a la primera página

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
                                variant={selected.includes(value) ? "default" : "outline"}
                                size="sm"
                                className="h-8"
                                onClick={() => handleChange(value)}
                            >
                                {category.label}
                            </Button>
                        );
                    })}
                </div>
            </div>
        </>
    );
};
