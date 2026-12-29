import Link from "next/link";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { Metadata } from "next";
import VisitorChart from "@/components/admin/VisitorChart";
import StatCards from "@/components/admin/StatCards";

export const metadata: Metadata = {
    title: "Dashboard quản trị",
    description: "Xem thống kê và quản lý hệ thống.",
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
                        Trang quản trị
                    </li>
                </ol>
            </nav>

            <div className="row bg-white border rounded mt-3">
                <div className="col-md-3 border-end mt-3 mb-3">
                    <AdminSidebar />
                </div>

                <div className="col-md-9">
                    <div className="mx-3 my-3">
                        <h3>Dashboard</h3>
                        <VisitorChart />
                        <StatCards />
                    </div>
                </div>
            </div>
        </section>
    );
}
