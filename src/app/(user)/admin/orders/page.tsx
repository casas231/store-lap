import Link from "next/link";
import AdminSidebar from "@/components/admin/AdminSidebar";
import OrderTabs from "@/components/admin/orders/OrderTabs";
import ModifyOrderModal from "@/components/admin/orders/ModifyOrderModal";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Quản lý đơn hàng",
    description: "Quản lý thông tin đơn hàng.",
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
                        <div className="d-flex justify-content-between align-items-center mt-3">
                            <h3>Quản lý đơn hàng</h3>

                            <button
                                type="button"
                                className="btn btn-warning"
                                data-bs-toggle="modal"
                                data-bs-target="#addOrderModal"
                            >
                                Thêm đơn hàng
                            </button>
                        </div>

                        <OrderTabs />
                    </div>
                </div>
            </div>

            <ModifyOrderModal mode="add" />
        </section>
    );
}
