import Banner from '@/components/common/banner';
import ProductCard from '@/components/products/ProductCard';

export default function Home() {
    return (
        <div>
            <div className="alert alert-danger mt-3" role="alert">
                Trang web đang bảo trì!
            </div>

            <Banner />

            <ProductCard />
        </div>
    );
}