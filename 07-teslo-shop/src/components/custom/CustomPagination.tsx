import { useEffect } from "react";

// Imports
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

// UI Components
import { Button } from "../ui/button";
import { useSearchParams } from "react-router";


interface Props {
    totalPages: number;
    siblings?: number; // páginas visibles a cada lado de la actual
    jump?: number;     // páginas que salta el "..."
};

type PageItem = number | 'jump-prev' | 'jump-next';

const range = (start: number, end: number) =>
    Array.from({ length: end - start + 1 }, (_, index) => start + index);

const getPageItems = (page: number, totalPages: number, siblings: number): PageItem[] => {
    // primera + última + actual + vecinas + dos "..."
    const maxItems = siblings * 2 + 5;

    // Si caben todas, no hace falta "..."
    if (totalPages <= maxItems) return range(1, totalPages);

    // Cantidad de números seguidos cuando estás cerca de un extremo
    const edgeCount = siblings * 2 + 3;

    // Cerca del inicio: 1 2 3 4 5 ... 20
    if (page <= siblings + 3) {
        return [...range(1, edgeCount), 'jump-next', totalPages];
    }

    // Cerca del final: 1 ... 16 17 18 19 20
    if (page >= totalPages - siblings - 2) {
        return [1, 'jump-prev', ...range(totalPages - edgeCount + 1, totalPages)];
    }

    // En el medio: 1 ... 9 10 11 ... 20
    return [1, 'jump-prev', ...range(page - siblings, page + siblings), 'jump-next', totalPages];
};

export const CustomPagination = ({ totalPages, siblings = 1, jump = 5 }: Props) => {

    const [searchParams, setSearchParams] = useSearchParams();

    const queryPage = searchParams.get('page') ?? '1';
    const parsedPage = Number(queryPage);

    // Válida si es entero, >= 1 y no supera el total de páginas
    const isValidPage =
        Number.isInteger(parsedPage) &&
        parsedPage >= 1 &&
        (totalPages === 0 || parsedPage <= totalPages);

    const page = isValidPage ? parsedPage : 1;

    const handleChangePage = (newPage: number) => {
        if (newPage < 1 || newPage > totalPages) return;

        setSearchParams((prev) => {
            const params = new URLSearchParams(prev);
            params.set('page', newPage.toString());
            return params;
        });
    };

    useEffect(() => {
        if (isValidPage) return;

        setSearchParams((prev) => {
            const params = new URLSearchParams(prev);
            params.set('page', '1');
            return params;
        }, { replace: true });
    }, [isValidPage, setSearchParams]);

    return (
        <div className="flex items-center justify-center space-x-2">
            <Button variant="outline" size="sm" className="cursor-pointer"
                disabled={ page === 1 }
                onClick={() => handleChangePage(page - 1)}>
                <ChevronLeft className="h-4 w-4" />
                Anterior
            </Button>

            {
                getPageItems(page, totalPages, siblings).map((item) => {
                    if (typeof item === 'number') {
                        return (
                            <Button
                                key={item}
                                variant={ item === page ? "default" : "outline" }
                                size="sm"
                                onClick={() => handleChangePage(item)}
                                className="cursor-pointer">
                                { item }
                            </Button>
                        );
                    }

                    // Se limita a 1..totalPages para no salirse del rango
                    const target = item === 'jump-prev'
                        ? Math.max(1, page - jump)
                        : Math.min(totalPages, page + jump);

                    return (
                        <Button
                            key={item}
                            variant="ghost"
                            size="sm"
                            title={`Ir a la página ${target}`}
                            aria-label={`Ir a la página ${target}`}
                            onClick={() => handleChangePage(target)}
                            className="cursor-pointer">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    );
                })
            }

            <Button
                variant="outline"
                size="sm"
                disabled={ page >= totalPages }
                onClick={() => handleChangePage(page + 1)}
                className="cursor-pointer">
                Siguiente
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    );
};