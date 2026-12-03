import Link from "next/link";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ProductTable from "@/components/admin/products/ProductTable";
import AddProductModal from "@/components/admin/products/AddProductModal";
import { ProductsResponse } from "@/types/product";

export default async function Page() {
    let products: ProductsResponse = { data: [] };

    try {
        const fetchProducts = await fetch(
            `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/filter/laptop?page=1&limit=1000`,
            {
                cache: "no-store",
            },
        );
        if (fetchProducts.ok) {
            products = await fetchProducts.json();
        }
    } catch (error) {
        console.error("Lỗi API:", error);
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

                            <div>
                                <button
                                    type="button"
                                    className="btn btn-warning"
                                    data-bs-toggle="modal"
                                    data-bs-target="#addProductModal"
                                >
                                    Thêm sản phẩm
                                </button>
                            </div>
                        </div>

                        <ProductTable products={products.data} />
                    </div>
                </div>
            </div>

            <AddProductModal />
        </section>
    );
}
