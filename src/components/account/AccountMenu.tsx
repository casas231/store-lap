"use client";

import { useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useAppContext } from "@/context/appContext";
import Link from "next/link";

export default function AccountMenu() {
    const view = useSearchParams().get("view");
    const { setUser, setIsAuth, user } = useAppContext();
    const router = useRouter();

    return (
        <div className="sidebar">
            <div className="d-flex align-items-center gap-3">
                <i className="bi bi-person-circle fs-1 text-danger" />

                <div>
                    <div>Tài khoản</div>
                    <div className="h5 fw-bold">{user?.fullName || "Nguyễn Văn A"}</div>
                </div>
            </div>

            <Link
                href="/account?view=profile"
                className={`btn border-0 text-start w-100 mt-3 ${
                    view === "profile" ? "btn-primary" : "btn-outline-primary"
                }`}
            >
                <i className="bi bi-person-circle me-2" />
                Thông tin cá nhân
            </Link>

            <Link
                href="/account?view=order"
                className={`btn border-0 text-start w-100 mt-3 ${
                    view === "order" ? "btn-primary" : "btn-outline-primary"
                }`}
            >
                <i className="bi bi-file-earmark-text-fill me-2" />
                Quản lý đơn hàng
            </Link>

            <Link
                href="/account?view=password"
                className={`btn border-0 text-start w-100 mt-3 ${
                    view === "password" ? "btn-primary" : "btn-outline-primary"
                }`}
            >
                <i className="bi bi-lock-fill me-2" />
                Thay đổi mật khẩu
            </Link>

            <button
                type="button"
                className="btn btn-outline-primary border-0 text-start w-100 mt-3"
                onClick={async () => {
                    try {
                        await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/logout`, {
                            method: "GET",
                            cache: "no-store",
                            credentials: "include",
                        });
                    } catch (error) {
                        console.error(error);
                    } finally {
                        setUser(null);
                        setIsAuth(false);
                        router.replace("/");
                    }
                }}
            >
                <i className="bi bi-power me-2" />
                Đăng xuất
            </button>
        </div>
    );
}
