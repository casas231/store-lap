import Banner from "@/components/common/Banner";
import ProductCard from "@/components/products/ProductCard";

export default function Home() {
  return (
    <div>
      <div className="alert alert-danger mt-3" role="alert">
        Trang web đang bảo trì!
      </div>
      return (
      <div>
        {/* Cảnh báo */}
        <div className="alert alert-danger mt-3" role="alert">
          Trang web đang bảo trì!
        </div>

        <Banner />
        {/* Banner chạy */}
        <Banner />

        <ProductCard />
      </div>
      );
      {/* Thẻ sản phẩm */}
      <ProductCard />
    </div>
  );
}
