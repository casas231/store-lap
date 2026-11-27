import Link from "next/link";
import ProductTable from "@/components/admin/ProductTable";
import AddProductModal from "@/components/admin/AddProductModal";
import ModifyProductModal from "@/components/admin/ModifyProductModal";

export default async function Page() {
    let products = { data: [] };

    try {
        const fetchProducts = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/filter/laptop`, {
            cache: "no-store",
        });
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
                    <h5 className="fw-bold">Trang quản trị</h5>

                    <Link href="/admin" className="btn btn-outline-primary border-0 text-start w-100 mt-3">
                        <i className="bi bi-house-fill me-2" />
                        Dashboard
                    </Link>
                    <Link href="/admin/orders" className="btn btn-outline-primary border-0 text-start w-100 mt-3">
                        <i className="bi bi-file-earmark-text-fill me-2" />
                        Đơn đặt hàng
                    </Link>
                    <Link href="/admin/customers" className="btn btn-outline-primary border-0 text-start w-100 mt-3">
                        <i className="bi bi-people-fill me-2" />
                        Khách hàng
                    </Link>
                    <Link href="/admin/products" className="btn btn-primary border-0 text-start w-100 mt-3">
                        <i className="bi bi-cart-fill me-2" />
                        Sản phẩm
                    </Link>
                    <button type="button" className="btn btn-outline-primary border-0 text-start w-100 mt-3">
                        <i className="bi bi-power me-2" />
                        Đăng xuất
                    </button>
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
