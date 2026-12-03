import Banner from "@/components/common/Banner";
import ProductCard from "@/components/products/ProductCard";
import { Product, ProductsResponse } from "@/types/product";
import ProductSlide from "@/components/products/ProductSlide";

export const dynamic = "force-dynamic";

export default async function Home() {
    let products: ProductsResponse = { data: [] };

    try {
        const fetchProducts = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/filter/laptop`, {
            cache: "no-store",
        });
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

            <ProductSlide products={products.data} />

            {/* Thẻ sản phẩm */}
            <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 mt-3">
                {products.data.map((product: Product, index: number) => {
                    return <ProductCard key={index} product={product} />;
                })}
            </div>
        </div>
    );
}
