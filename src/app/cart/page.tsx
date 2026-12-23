import Link from "next/link";
import { Metadata } from "next";
import CartClient from "./cart-client";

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

            <CartClient />
        </section>
    );
}
