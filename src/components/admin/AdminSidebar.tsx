"use client";
import { usePathname } from "next/navigation";
import { useAppContext } from "@/context/appContext";
import { useRouter } from "nextjs-toploader/app";
import Link from "next/link";

export default function AdminSidebar() {
    const pathname = usePathname();
    const { setUser, setIsAuth } = useAppContext();
    const router = useRouter();

    return (
        <div id="adminSidebar">
            <h5 className="fw-bold">Trang quản trị</h5>

            <Link
                href="/admin"
                className={`btn border-0 text-start w-100 mt-3 ${pathname === "/admin" ? "btn-primary" : "btn-outline-primary"}`}
            >
                <i className="bi bi-house-fill me-2" />
                Dashboard
            </Link>

            <Link
                href="/admin/orders"
                className={`btn border-0 text-start w-100 mt-3 ${pathname === "/admin/orders" ? "btn-primary" : "btn-outline-primary"}`}
            >
                <i className="bi bi-file-earmark-text-fill me-2" />
                Đơn đặt hàng
            </Link>

            <Link
                href="/admin/customers"
                className={`btn border-0 text-start w-100 mt-3 ${pathname === "/admin/customers" ? "btn-primary" : "btn-outline-primary"}`}
            >
                <i className="bi bi-people-fill me-2" />
                Khách hàng
            </Link>

            <Link
                href="/admin/products"
                className={`btn border-0 text-start w-100 mt-3 ${pathname === "/admin/products" ? "btn-primary" : "btn-outline-primary"}`}
            >
                <i className="bi bi-cart-fill me-2" />
                Sản phẩm
            </Link>

            <Link
                href="/admin/vouchers"
                className={`btn border-0 text-start w-100 mt-3 ${pathname === "/admin/vouchers" ? "btn-primary" : "btn-outline-primary"}`}
            >
                <i className="bi bi-ticket-detailed-fill me-2" />
                Voucher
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
