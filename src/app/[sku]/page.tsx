import { notFound } from "next/navigation";
import Link from "next/link";
import ProductCarousel from "@/components/products/ProductCarousel";
import CartAction from "@/components/cart/CartAction";
import type { ProductDetailResponse } from "@/types/product";
import type { ReviewsResponse } from "@/types/review";
import ProductReview from "@/components/products/ProductReview";
import type { Metadata } from "next";

async function fetchProduct(sku: string): Promise<ProductDetailResponse | null> {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/${sku}`, {
        method: "GET",
        cache: "no-store",
    });

    if (response.status === 404) return null;
    if (!response.ok) {
        throw new Error(`Không tải được sản phẩm: HTTP ${response.status}`);
    }

    const product: ProductDetailResponse = await response.json();
    return product.data ? product : null;
}

async function fetchReviews(product_id: number): Promise<ReviewsResponse> {
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/reviews?product_id=${product_id}`, {
            method: "GET",
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error(`Không tải được đánh giá: HTTP ${response.status}`);
    }

    return response.json();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { sku } = await params;
    const product = await fetchProduct(sku);

    if (!product) {
        return {
            title: "Sản phẩm không tồn tại",
            description: "Sản phẩm không tồn tại.",
        };
    }

    return {
        title: product.data.name,
        description: `Mua ${product.data.name} chính hãng tại StoreLap`,
    };
}

type Props = {
    params: Promise<{ sku: string }>;
};

const categoryName: Record<string, string> = {
    "laptop-gaming": "LAPTOP GAMING",
    "laptop-office": "LAPTOP VĂN PHÒNG",
    "laptop-graphic": "LAPTOP ĐỒ HỌA",
    "laptop-workstation": "LAPTOP WORKSTATION",
};

export default async function Page({ params }: Props) {
    const { sku } = await params;
    const product = await fetchProduct(sku);
    if (!product) notFound();

    const reviews = await fetchReviews(product.data.id);

    const rawCategory = product.data.category;
    const categorySlug = String(rawCategory).replace(",", "-").trim();
    const categoryLabel = categoryName[categorySlug];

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
                    <li className="breadcrumb-item">
                        <Link className="text-decoration-none" href={`/collection/${categorySlug}`}>
                            {categoryLabel}
                        </Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        {product.data.name}
                    </li>
                </ol>
            </nav>

            <div className="row mt-3">
                {/* Ảnh sản phẩm + 4 ảnh nhỏ */}
                <ProductCarousel key={product.data.id} product={product} />

                <div className="col-md-6">
                    <h5 className="mb-3">{product.data.name}</h5>

                    <div className="mb-3">
                        <span className="h3 me-2" style={{ color: "red" }}>
                            <b>{product.data.price.toLocaleString("vi-VN")}đ</b>
                        </span>
                        <span className="text-muted">
                            <s>{product.data.original_price.toLocaleString("vi-VN")}đ</s>
                        </span>
                    </div>

                    {/* Ô thời gian bảo hành */}
                    <p className="mb-3 bg-warning d-inline-block px-2 py-1 rounded">
                        Bảo hành: {product.data.warranty} tháng
                    </p>

                    <p className="mb-1">
                        <b>Mô tả sản phẩm</b>
                    </p>
                    <p className="mb-1">CPU: {product.data.cpu}</p>
                    <p className="mb-1">RAM: {product.data.ram}</p>
                    <p className="mb-1">Ổ cứng: {product.data.storage}</p>
                    <p className="mb-3">Màn hình: {product.data.screen}</p>

                    <CartAction product={product.data} />
                </div>
            </div>

            {/* Thẻ thông số kỹ thuật */}
            <div className="card mt-3">
                <h5 className="card-header text-bg-primary p-3">THÔNG SỐ KỸ THUẬT</h5>

                <div className="card-body">
                    <div className="row">
                        <div className="col-3 fw-bold">CPU</div>
                        <div className="col-9">{product.data.cpu}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">RAM</div>
                        <div className="col-9">{product.data.ram}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">Ổ cứng</div>
                        <div className="col-9">{product.data.storage}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">GPU</div>
                        <div className="col-9">{product.data.card}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">Màn hình</div>
                        <div className="col-9">{product.data.screen}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">Khối lượng</div>
                        <div className="col-9">{product.data.weight}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">Dung lượng pin</div>
                        <div className="col-9">{product.data.battery}</div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-3 fw-bold">Hệ điều hành</div>
                        <div className="col-9">{product.data.os}</div>
                    </div>
                </div>
            </div>

            {/* Thẻ đánh giá sản phẩm */}
            <div className="card mt-3">
                <div className="card-body">
                    <ProductReview
                        reviews={reviews.data}
                        summary={reviews.summary}
                        product_id={product.data.id}
                        product_name={product.data.name}
                        image_url={product.data.images[0]?.url}
                    />
                </div>
            </div>
        </section>
    );
}
