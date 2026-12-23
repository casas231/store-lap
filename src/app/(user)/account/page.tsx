import Link from "next/link";
import AccountMenu from "@/components/account/AccountMenu";
import Profile from "@/components/account/Profile";
import Order from "@/components/account/Order";
import Password from "@/components/account/Password";
import { Suspense } from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Tài khoản",
    description: "Quản lý thông tin tài khoản của bạn.",
    robots: {
        index: false,
        follow: false,
    },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
    const { view } = await searchParams;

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
                        Tài khoản
                    </li>
                </ol>
            </nav>

            <div className="row bg-white border rounded mt-3">
                <div className="col-md-3 border-end mt-3 mb-3">
                    <Suspense fallback={<div className="text-muted">Đang tải menu...</div>}>
                        <AccountMenu />
                    </Suspense>
                </div>

                <div className="col-md-9">
                    {!view && (
                        <p className="mt-3">
                            Bạn đang ở trang tài khoản. Vui lòng chọn các mục bên trái/bên trên để xem thông tin.
                        </p>
                    )}
                    {view === "profile" && <Profile />}
                    {view === "order" && <Order />}
                    {view === "password" && <Password />}
                </div>
            </div>
        </section>
    );
}
