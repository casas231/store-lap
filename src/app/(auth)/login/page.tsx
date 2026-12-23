import Link from "next/link";
import LoginForm from "./login-form";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Đăng nhập tài khoản",
    description: "Đăng nhập tài khoản để mua sắm tại StoreLap",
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
                        Đăng nhập tài khoản
                    </li>
                </ol>
            </nav>

            <LoginForm />
        </section>
    );
}
