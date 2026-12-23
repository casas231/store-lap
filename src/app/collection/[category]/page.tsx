import Link from "next/link";
import FilterPrice from "@/components/category/FilterPrice";
import FilterBrand from "@/components/category/FilterBrand";
import FilterCPU from "@/components/category/FilterCPU";
import FilterStorage from "@/components/category/FilterStorage";
import ProductCard from "@/components/products/ProductCard";
import ProductSort from "@/components/category/ProductSort";
import { Suspense } from "react";
import { Product, ProductsResponse } from "@/types/product";
import { Metadata } from "next";

export async function generateMetadata({
    params,
    searchParams,
}: {
    params: Promise<{ category: string }>;
    searchParams: Promise<{ q?: string }>;
}): Promise<Metadata> {
    const { category } = await params;
    const { q } = await searchParams;
    const keyword = q?.trim();

    if (category === "all" && keyword) {
        return {
            title: `Danh sách ${keyword}`,
            description: `Danh sách "${keyword}"`,
            robots: {
                index: false,
                follow: true,
            },
        };
    }

    return {};
}

export default async function CollectionPage({
    params,
    searchParams,
}: {
    params: Promise<{ category: string }>;
    searchParams: Promise<{
        q?: string;
        cpu?: string;
        ram?: string;
        card?: string;
        storage?: string;
        brand?: string;
        priceRange?: string;
        orderBy?: string;
        order?: string;
        page?: string;
    }>;
}) {
    const { category } = await params;
    const searchParam = await searchParams;

    const query = new URLSearchParams({
        q: searchParam.q ?? "",
        orderBy: searchParam.orderBy ?? "id",
        order: searchParam.order ?? "1",
        page: searchParam.page ?? "1",
        limit: "1000",
        brand: searchParam.brand ?? "[]",
        cpu: searchParam.cpu ?? "[]",
        ram: searchParam.ram ?? "[]",
        storage: searchParam.storage ?? "[]",
        priceRange: searchParam.priceRange ?? "[]",
    });

    let productList: ProductsResponse = { data: [] };

    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/filter/${category}?${query.toString()}`,
            {
                method: "GET",
            },
        );

        if (response.ok) {
            productList = await response.json();
        }
    } catch (error) {
        console.error(error);
    }

    const categoryName: Record<string, string> = {
        all: searchParam.q ? `KẾT QUẢ TÌM KIẾM: "${searchParam.q}"` : "TẤT CẢ SẢN PHẨM",
        "laptop-gaming": "LAPTOP GAMING",
        "laptop-office": "LAPTOP VĂN PHÒNG",
        "laptop-graphic": "LAPTOP ĐỒ HỌA",
        "laptop-workstation": "LAPTOP WORKSTATION",
    };

    return (
        <div className="row mt-3 gx-3">
            {/* Thanh điều hướng */}
            <nav className="col-12" aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <Link className="text-decoration-none" href="/">
                            Trang chủ
                        </Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        {categoryName[category]}
                    </li>
                </ol>
            </nav>

            <div className="col-12 col-md-2 d-none d-md-block">
                <div className="bg-white border rounded p-3">
                    <div className="bg-white border mb-3 justify-content-center align-items-center d-none d-md-flex">
                        <div className="fw-bold">LỌC SẢN PHẨM</div>
                    </div>

                    <Suspense fallback={<div className="text-muted small">Đang tải bộ lọc...</div>}>
                        <FilterPrice />

                        <div className="fw-bold mt-3">LỌC SẢN PHẨM</div>
                        <div className="border-bottom my-3"></div>

                        <FilterBrand />
                        <FilterCPU />
                        <FilterStorage />
                    </Suspense>
                </div>
            </div>

            <div className="d-flex d-md-none gap-2 mb-3 position-relative">
                <Suspense fallback={null}>
                    <div className="dropdown position-static priceDropdown">
                        <button
                            className="btn btn-outline-dark dropdown-toggle"
                            type="button"
                            data-bs-toggle="dropdown"
                            data-bs-display="static"
                            data-bs-auto-close="outside"
                            aria-expanded="false"
                        >
                            Giá
                        </button>

                        <div className="dropdown-menu p-3" style={{ left: 8, right: 8, width: "auto" }}>
                            <FilterPrice />
                        </div>
                    </div>

                    <div className="dropdown position-static featureDropdown">
                        <button
                            className="btn btn-outline-dark dropdown-toggle"
                            type="button"
                            data-bs-toggle="dropdown"
                            data-bs-display="static"
                            data-bs-auto-close="outside"
                            aria-expanded="false"
                        >
                            Lọc sản phẩm
                        </button>

                        <div className="dropdown-menu p-3" style={{ left: 8, right: 8, width: "auto" }}>
                            <FilterBrand />
                            <FilterCPU />
                            <FilterStorage />
                        </div>
                    </div>
                </Suspense>
            </div>

            <div className="col-12 col-md-10">
                <div className="justify-content-between align-items-center d-flex">
                    <div className="fw-bold">
                        Tìm thấy <span className="text-primary">{productList?.data?.length ?? 0}</span> sản phẩm
                    </div>

                    <Suspense fallback={null}>
                        <ProductSort />
                    </Suspense>
                </div>

                <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 mt-3">
                    {productList?.data?.map((product: Product) => {
                        return <ProductCard key={product.id ?? product.sku} product={product} />;
                    })}
                </div>
            </div>

            <nav aria-label="Các trang">
                <ul className="pagination justify-content-center mt-3">
                    <li className="page-item">
                        <a className="page-link" href="#" aria-label="Trước">
                            <span aria-hidden="true">&laquo;</span>
                        </a>
                    </li>
                    <li className="page-item active">
                        <a className="page-link" href="#">
                            1
                        </a>
                    </li>
                    <li className="page-item">
                        <a className="page-link" href="#">
                            2
                        </a>
                    </li>
                    <li className="page-item">
                        <a className="page-link" href="#">
                            3
                        </a>
                    </li>
                    <li className="page-item">
                        <a className="page-link" href="#" aria-label="Tiếp">
                            <span aria-hidden="true">&raquo;</span>
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    );
}
