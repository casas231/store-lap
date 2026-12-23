import Link from "next/link";
import OrderDetail from "@/components/account/OrderDetail";
import AccountMenu from "@/components/account/AccountMenu";
import { Suspense } from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Chi tiết đơn hàng",
    description: "Xem chi tiết đơn hàng của bạn.",
    robots: {
        index: false,
        follow: false,
    },
};

type Props = {
    searchParams: Promise<{
        "order-id"?: string;
    }>;
};

export default async function Page({ searchParams }: Props) {
    const params = await searchParams;
    const orderId = params["order-id"];
    if (!orderId) {
        return <p className="mt-3">Thiếu mã đơn hàng.</p>;
    }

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
                    <li className="breadcrumb-item">
                        <Link className="text-decoration-none" href="/account">
                            Tài khoản
                        </Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        Chi tiết đơn hàng
                    </li>
                </ol>
            </nav>

            <div className="row bg-white border rounded mt-3">
                <div className="col-md-3 border-end mt-3 mb-3">
                    <Suspense fallback={<div className="text-muted">Đang tải menu...</div>}>
                        <AccountMenu />
                    </Suspense>
                </div>

                <div className="col-md-9 px-2 py-2 px-md-3 py-md-3">
                    <OrderDetail orderId={orderId} />
                </div>
            </div>
        </section>
    );
}
