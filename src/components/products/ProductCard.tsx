import Link from "next/link";
import ProductCardAction from "./ProductCardAction";
import { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className="col">
            <div className="card h-100">
                <div className="position-relative" style={{ paddingBottom: "100%" }}>
                    <img
                        src={product.images?.[0]?.url}
                        className="position-absolute top-0 start-0 w-100 h-100 d-inline-block object-fit-contain"
                        alt={product.name}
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
                        <h5 className="card-text" style={{ color: "red" }}>
                            {product.price.toLocaleString("vi-VN")}đ
                        </h5>

                        <p className="card-text text-muted">
                            <s>{product.original_price.toLocaleString("vi-VN")}đ</s>
                        </p>
                        <ProductCardAction product={product} />
                    </div>
                </div>
            </div>
        </div>
    );
}
