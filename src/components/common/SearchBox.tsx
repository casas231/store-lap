"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import Link from "next/link";
import Image from "next/image";
import { Product, ProductsResponse } from "@/types/product";

export default function SearchBox() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Đồng bộ ô input với param `q` trên URL (để khi F5 hoặc back trang vẫn giữ từ khóa)
    const [keyword, setKeyword] = useState(searchParams.get("q") || "");
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [showList, setShowList] = useState(false);

    useEffect(() => {
        setKeyword(searchParams.get("q") || "");
    }, [searchParams]);

    useEffect(() => {
        if (!showList) return;

        const q = keyword.trim();
        if (!q) {
            setProducts([]);
            setLoading(false);
            return;
        }
        setLoading(true);

        const controller = new AbortController();
        const timer = window.setTimeout(async () => {
            try {
                const query = new URLSearchParams({
                    q,
                    orderBy: "id",
                    order: "1",
                    page: "1",
                    limit: "4",
                    brand: "[]",
                    cpu: "[]",
                    ram: "[]",
                    storage: "[]",
                    priceRange: "[]",
                });

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/filter/all?${query.toString()}`,
                    {
                        method: "GET",
                        signal: controller.signal,
                    },
                );

                if (!response.ok) throw new Error(`Lỗi API: ${response.status}`);

                const result = (await response.json()) as ProductsResponse;
                setProducts(result.data ?? []);
            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error("Không tải được gợi ý sản phẩm:", error);
                    setProducts([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 300);

        return () => {
            window.clearTimeout(timer);
            controller.abort();
        };
    }, [keyword, showList]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setShowList(false);

        const trimmed = keyword.trim();
        if (!trimmed) {
            router.push("/collection/all");
            return;
        }

        router.push(`/collection/all?q=${encodeURIComponent(trimmed)}`);
    };

    return (
        <form
            onSubmit={handleSearch}
            className="position-relative d-flex col-lg-6 mx-lg-auto my-2 my-lg-0"
            role="search"
        >
            <input
                className="form-control me-2"
                type="search"
                value={keyword}
                onChange={(e) => {
                    setKeyword(e.target.value);
                    setShowList(true);
                }}
                onFocus={() => setShowList(true)}
                placeholder="Tìm kiếm sản phẩm..."
                aria-label="Search"
            />

            {showList && keyword.trim() && (
                <div
                    className="list-group position-absolute top-100 start-0 w-100 shadow mt-1 overflow-hidden"
                    style={{ zIndex: 1000 }}
                >
                    {loading ? (
                        <span className="list-group-item text-muted">Đang tìm...</span>
                    ) : products.length > 0 ? (
                        <>
                            {products.map((product) => (
                                <Link
                                    key={product.id}
                                    href={`/${product.sku}`}
                                    className="list-group-item list-group-item-action text-dark d-flex align-items-center gap-3 py-2"
                                    onClick={() => setShowList(false)}
                                >
                                    <Image
                                        src={product.images?.[0]?.url || "/images/placeholder.webp"}
                                        alt={product.name}
                                        width={60}
                                        height={60}
                                        className="object-fit-contain flex-shrink-0"
                                    />

                                    <div>
                                        <span className="d-block text-wrap">{product.name}</span>
                                        <span className="d-block text-danger">
                                            {product.price.toLocaleString("vi-VN")}đ
                                        </span>
                                    </div>
                                </Link>
                            ))}

                            <Link
                                className="list-group-item list-group-item-action text-dark text-center"
                                href={`/collection/all?q=${encodeURIComponent(keyword.trim())}`}
                                onClick={() => setShowList(false)}
                            >
                                Xem tất cả kết quả tìm được
                            </Link>
                        </>
                    ) : (
                        <span className="list-group-item text-muted">Không tìm thấy sản phẩm.</span>
                    )}
                </div>
            )}

            <button className="btn btn-success text-nowrap" type="submit">
                <i className="bi bi-search" />
            </button>
        </form>
    );
}
