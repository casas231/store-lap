import Link from "next/link";
import AdminSidebar from "@/components/admin/AdminSidebar";
import VoucherTable from "@/components/admin/voucher/VoucherTable";
import AddVoucherModal from "@/components/admin/voucher/AddVoucherModal";

const vouchers = [
    {
        id: 1,
        code: "BF2026",
        discount_type: "percent",
        discount_value: 33,
        max_discount: 5000000,
        min_order_value: 15000000,
        usage_limit: 100,
        used_count: 0,
        start_date: "2026-11-27",
        end_date: "2026-11-30",
        is_active: 1,
    },
    {
        id: 2,
        code: "YEAR2026",
        discount_type: "fixed",
        discount_value: 500000,
        max_discount: null,
        min_order_value: 20000000,
        usage_limit: 3000,
        used_count: 15,
        start_date: "2026-01-01",
        end_date: "2026-12-31",
        is_active: 1,
    },
];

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
                            <h3>Quản lý voucher</h3>

                            <div>
                                <button
                                    type="button"
                                    className="btn btn-warning"
                                    data-bs-toggle="modal"
                                    data-bs-target="#addVoucherModal"
                                >
                                    Thêm voucher
                                </button>
                            </div>
                        </div>

                        <VoucherTable vouchers={vouchers} />
                    </div>
                </div>
            </div>

            <AddVoucherModal />
        </section>
    );
}
