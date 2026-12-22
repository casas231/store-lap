"use client";

import type { Product, ProductsResponse } from "@/types/product";
import { useEffect, useState } from "react";
import ProductTable from "./ProductTable";
import { toast } from "react-toastify";

export default function GetProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        async function fetchProducts() {
            setLoading(true);
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/filter/laptop?page=1&limit=1000`,
                    {
                        method: "GET",
                        cache: "no-store",
                    },
                );

                if (!response.ok) throw new Error(`Lỗi: ${response.status}`);

                const result: ProductsResponse = await response.json();
                setProducts(result.data);
            } catch (error) {
                console.error("Lỗi API:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    async function handleDeleteProduct(id: number) {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/product`, {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id }),
            });

            const result: { message: string } = await response.json();
            if (!response.ok) throw new Error(result.message || `Lỗi: ${response.status}`);

            setProducts((current) => current.filter((product) => product.id !== id));
            toast.success(result.message || "Xóa sản phẩm thành công.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Không thể xóa sản phẩm.");
        }
    }

    return (
        <div>
            {loading ? (
                <div className="mt-3">Đang tải...</div>
            ) : (
                <ProductTable products={products} onDelete={handleDeleteProduct} />
            )}
        </div>
    )
}