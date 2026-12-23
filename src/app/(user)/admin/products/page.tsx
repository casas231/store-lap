import Link from "next/link";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ModifyProductModal from "@/components/admin/products/ModifyProductModal";
import GetProducts from "@/components/admin/products/ProductManager";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Quản lý sản phẩm",
    description: "Quản lý thông tin sản phẩm.",
    robots: {
        index: false,
        follow: false,
    },
};

export default async function Page() {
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
                            <h3>Quản lý sản phẩm</h3>

                            <button
                                type="button"
                                className="btn btn-warning"
                                data-bs-toggle="modal"
                                data-bs-target="#addProductModal"
                            >
                                Thêm sản phẩm
                            </button>
                        </div>

                        <GetProducts />
                    </div>
                </div>
            </div>

            <ModifyProductModal mode="add" />
        </section>
    );
}
