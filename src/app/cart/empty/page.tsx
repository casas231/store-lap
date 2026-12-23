import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Thông tin giỏ hàng",
    description: "Thông tin giỏ hàng của bạn",
    robots: {
        index: false,
        follow: false,
    },
};

export default function Page() {
    return (
        <section>
            {/* Thanh điều hướng */}
            <nav aria-label="breadcrumb" className="mt-3">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <Link className="text-decoration-none" href="/">
                            Trang chủ
                        </Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        Thông tin giỏ hàng
                    </li>
                </ol>
            </nav>

            <div className="text-center" style={{ padding: "90px 0" }}>
                <h5 className="fw-bold">Không có sản phẩm nào trong giỏ hàng, vui lòng quay lại</h5>
                <Link href="/" className="text-decoration-none text-danger fw-bold">
                    <i className="bi bi-arrow-left"></i> Quay lại trang chủ
                </Link>
            </div>
        </section>
    );
}
