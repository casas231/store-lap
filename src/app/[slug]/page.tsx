import { products } from "@/data/products";
import { specs } from "@/data/specs";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductGallery from "@/components/products/ProductGallery";

type Props = {
    params: Promise<{ slug: string }>;
};

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const product = products.find((product) => product.slug === slug);
    const spec = product ? specs[product.id] : undefined;

    if (!product || !spec) {
        notFound();
    }

    return (
        <main>
            {/* Thanh điều hướng */}
            <nav aria-label="breadcrumb" className="mt-3">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <Link className="text-decoration-none" href="/">
                            Trang chủ
                        </Link>
                    </li>
                    <li className="breadcrumb-item">
                        <Link
                            className="text-decoration-none"
                            href="/laptop-gaming"
                        >
                            LAPTOP GAMING
                        </Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        {product.name}
                    </li>
                </ol>
            </nav>

            <div className="row mt-3">
                {/* Ảnh sản phẩm + 4 ảnh nhỏ */}
                <ProductGallery
                    image={product.thumbnails[0]}
                    thumbnails={product.thumbnails}
                />

                <div className="col-md-6">
                    <h5 className="mb-3">{product.name}</h5>

                    <div className="mb-3">
                        <span className="h3 me-2" style={{ color: "red" }}>
                            <b>{product.price.toLocaleString("vi-VN")}đ</b>
                        </span>
                        <span className="text-muted">
                            <s>{product.oldPrice.toLocaleString("vi-VN")}đ</s>
                        </span>
                    </div>

                    {/* Ô thời gian bảo hành */}
                    <p className="mb-3 bg-warning d-inline-block px-2 py-1 rounded">
                        Bảo hành: {product.warranty} tháng
                    </p>

                    <p className="mb-1">
                        <b>Mô tả sản phẩm</b>
                    </p>
                    <p className="mb-1">CPU: {spec.cpu}</p>
                    <p className="mb-1">RAM: {spec.ram}</p>
                    <p className="mb-1">Ổ cứng: {spec.storage}</p>
                    <p className="mb-3">Màn hình: {spec.screen}</p>

                    <div className="mb-3">
                        <h5>Phân loại:</h5>
                        <div
                            className="btn-group-vertical"
                            role="group"
                            aria-label="Phân loại"
                        >
                            <input
                                type="radio"
                                className="btn-check"
                                name="options"
                                id="option1"
                                autoComplete="off"
                                defaultChecked
                            />
                            <label
                                className="btn btn-outline-primary"
                                htmlFor="option1"
                            >
                                Lựa chọn 1
                            </label>
                            <input
                                type="radio"
                                className="btn-check"
                                name="options"
                                id="option2"
                                autoComplete="off"
                            />
                            <label
                                className="btn btn-outline-primary"
                                htmlFor="option2"
                            >
                                Lựa chọn 2
                            </label>
                            <input
                                type="radio"
                                className="btn-check"
                                name="options"
                                id="option3"
                                autoComplete="off"
                            />
                            <label
                                className="btn btn-outline-primary"
                                htmlFor="option3"
                            >
                                Lựa chọn 3
                            </label>
                        </div>
                    </div>

                    <div className="mb-3 d-flex align-items-center gap-2">
                        <label htmlFor="quantity" className="form-label mb-0">
                            Số lượng:
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="quantity"
                            defaultValue={1}
                            min={1}
                            style={{ width: "80px" }}
                        />
                    </div>

                    <Link
                        href="/cart"
                        className="btn btn-primary btn-lg mb-3 me-2"
                    >
                        <i className="bi bi-cart-plus"></i> ĐẶT HÀNG
                    </Link>

                    <Link
                        href="/cart"
                        className="btn btn-outline-secondary btn-lg mb-3"
                    >
                        <i className="bi bi-cart"></i> THÊM VÀO GIỎ
                    </Link>
                </div>
            </div>

            {/* Thẻ thông số kỹ thuật */}
            <div className="card mt-3">
                <h5 className="card-header text-bg-primary p-3">
                    THÔNG SỐ KỸ THUẬT
                </h5>

                <div className="card-body">
                    <div className="row">
                        <div className="col-3 fw-bold">CPU</div>
                        <div className="col-9">{spec.cpu}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">RAM</div>
                        <div className="col-9">{spec.ram}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">Ổ cứng</div>
                        <div className="col-9">{spec.storage}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">GPU</div>
                        <div className="col-9">{spec.gpu}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">Màn hình</div>
                        <div className="col-9">{spec.screen}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">Khối lượng</div>
                        <div className="col-9">{spec.weight}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">Dung lượng pin</div>
                        <div className="col-9">{spec.battery}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">Hệ điều hành</div>
                        <div className="col-9">{spec.os}</div>
                    </div>
                </div>
            </div>
        </main>
    );
}
