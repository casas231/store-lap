import Link from "next/link";
import ProductCardAction from "./ProductCardAction";
import { Product } from "@/types/product";
import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className="col">
            <div className="card h-100">
                <div className="position-relative" style={{ paddingBottom: "100%" }}>
                    <Image
                        src={product.images?.[0]?.url}
                        alt={product.name}
                        fill
                        className="object-fit-contain"
                        sizes="(max-width: 576px) 50vw, (max-width: 992px) 33vw, 25vw"
                    />
                </div>

                <div className="card-body d-flex flex-column">
                    <h6
                        className="card-title"
                        style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                        }}
                    >
                        <Link href={`/${product.sku}`} className="text-decoration-none text-dark">
                            {product.name}
                        </Link>
                    </h6>

                    <div className="mt-auto">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <div>
                                <h5 className="card-text fs-6 d-md-none" style={{ color: "red" }}>
                                    {product.price.toLocaleString("vi-VN")}đ
                                </h5>
                                <h5 className="card-text d-none d-md-block" style={{ color: "red" }}>
                                    {product.price.toLocaleString("vi-VN")}đ
                                </h5>

                                <p className="card-text text-muted small d-md-none">
                                    <s>{product.original_price.toLocaleString("vi-VN")}đ</s>
                                </p>
                                <p className="card-text text-muted d-none d-md-block">
                                    <s>{product.original_price.toLocaleString("vi-VN")}đ</s>
                                </p>
                            </div>

                            <span className="badge text-bg-danger">
                                -{Math.round(((product.original_price - product.price) / product.original_price) * 100)}%
                            </span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center">
                            <ProductCardAction product={product} />

                            {product.stock > 0 ? (
                                <span className="badge rounded-pill bg-success-subtle text-success-emphasis">Còn hàng</span>
                            ) : (
                                <span className="badge rounded-pill bg-danger-subtle text-danger-emphasis">Hết hàng</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
