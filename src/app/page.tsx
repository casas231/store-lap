import Banner from '@/components/common/banner';
import Link from 'next/link';
import { products } from '@/data/products';

export default function Home() {
    return (
        <div>
            <div className="alert alert-danger mt-3" role="alert">
                Trang web đang bảo trì!
            </div>

            <Banner />

            <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 mt-3">
                {products.map((product) => (
                    <div key={product.id} className="col">
                        <div className="card h-100">
                            <img src={product.image} className="card-img-top" alt={product.name} />

                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">
                                    <Link href={product.slug} className="text-decoration-none text-dark">
                                        {product.name}
                                    </Link>
                                </h5>
                                
                                <div className="mt-auto">
                                    <h5 className="card-text" style={{ color: 'red' }}>
                                        {product.price.toLocaleString('vi-VN')}đ
                                    </h5>
                                    <p className="card-text text-muted">
                                        <s>{product.oldPrice.toLocaleString('vi-VN')}đ</s>
                                    </p>
                                    <Link href="/cart" className="btn btn-danger">
                                        THÊM VÀO GIỎ
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}