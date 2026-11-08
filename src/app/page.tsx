import Banner from '@/components/common/banner';
import Link from 'next/link';

export default function Home() {
    return (
        <div>
            <div className="container-lg">
                <div className="alert alert-danger mt-3" role="alert">
                    Trang web đang bảo trì!
                </div>

                <Banner />

                <div className="card mt-3" style={{width: '18rem'}}>
                    <img src="/images/products/pc.jpg" className="card-img-top" alt="PC" />

                    <div className="card-body">
                        <h5 className="card-title">
                            <Link href="/test" className="text-decoration-none text-dark">PC CHƠI GAME HIỆU SUẤT CAO RTX 3060 12GB - i5 12400F</Link>
                        </h5>
                        <h5 className="card-text" style={{color: 'red'}}>22.280.000 đ</h5>
                        <Link href="/cart" className="btn btn-danger">THÊM VÀO GIỎ</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}