import Banner from "@/components/common/Banner";
import ProductCard from "@/components/products/ProductCard";

export default function Home() {
    return (
        <div>
            {/* Cảnh báo */}
            <div className="alert alert-danger mt-3" role="alert">
                Trang web đang bảo trì!
            </div>

            {/* Banner chạy */}
            <Banner />

            {/* Thẻ sản phẩm */}
            <ProductCard />
        </div>
    );
}
