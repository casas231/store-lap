import Banner from "@/components/common/Banner";
import ProductCard from "@/components/products/ProductCard";
import { Product, ProductsResponse } from "@/types/product";
import ProductSlide from "@/components/products/ProductSlide";

export const dynamic = "force-dynamic";

export default async function Home() {
    let products: ProductsResponse = { data: [] };

    try {
        const fetchProducts = await fetch(
            `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/filter/laptop?page=1&limit=1000`,
            {
                cache: "no-store",
            },
        );
        if (fetchProducts.ok) {
            products = await fetchProducts.json();
        }
    } catch (error) {
        console.error("Lỗi API:", error);
    }

    return (
        <div>
            {/* Cảnh báo */}
            <div className="alert alert-danger mt-3" role="alert">
                Trang web đang bảo trì!
            </div>

            {/* Banner chạy */}
            <Banner />

            {/* Slide sản phẩm */}
            <ProductSlide products={products.data} category="laptop,gaming" />
            <ProductSlide products={products.data} category="laptop,office" />
            <ProductSlide products={products.data} category="laptop,graphic" />
            <ProductSlide products={products.data} category="laptop,workstation" />
        </div>
    );
}
