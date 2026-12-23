import Link from "next/link";
import SignupForm from "./signup-form";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Đăng ký tài khoản thành viên",
    description: "Đăng ký tài khoản thành viên để mua sắm tại StoreLap",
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
                        Đăng ký tài khoản thành viên
                    </li>
                </ol>
            </nav>

            <SignupForm />
        </section>
    );
}
