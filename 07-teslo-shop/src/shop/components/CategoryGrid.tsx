// UI Components
import { Button } from "@/components/ui/button";

// Interface
import type { Category } from "../interfaces/category.interface";


interface Props {
    categoryName: string;
    categories: Category[]
};

export const CategoryGrid = ({ categoryName, categories }: Props) => {
    return (
        <>
            {/* Sizes */}
            <div className="space-y-4">
                <h4 className="font-medium">{ categoryName }</h4>
                <div className="grid grid-cols-3 gap-2">
                    {categories.map((size) => (
                        <Button
                            key={size.id}
                            variant="outline"
                            size="sm"
                            className="h-8"
                        >
                            {size.label}
                        </Button>
                    ))}
                </div>
            </div>
        </>
    );
};
