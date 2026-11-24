import Banner from "@/components/common/Banner";
import ProductCard from "@/components/products/ProductCard";

export default async function Home() {
    const fetchProducts = await fetch(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/filter/laptop`,
        {
            credentials: "include",
            method: "GET",
        },
    );
    const products = await fetchProducts.json();

    return (
        <div>
            {/* Cảnh báo */}
            <div className="alert alert-danger mt-3" role="alert">
                Trang web đang bảo trì!
            </div>

            {/* Banner chạy */}
            <Banner />

            {/* Thẻ sản phẩm */}
            <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 mt-3">
                {products.data.map((product: any, index: number) => {
                    return <ProductCard key={index} product={product} />;
                })}
            </div>
        </div>
    );
}
