import { products } from "@/data/products";
import Link from "next/link";

export default function ProductCard() {
    return (
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 mt-3">
            {products.map((product) => (
                <div key={product.id} className="col">
                    <div className="card h-100">
                        <img
                            src={product.image}
                            className="card-img-top"
                            alt={product.name}
                        />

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
                                <Link
                                    href={product.slug}
                                    className="text-decoration-none text-dark"
                                >
                                    {product.name}
                                </Link>
                            </h6>

                            <div className="mt-auto">
                                <h5
                                    className="card-text"
                                    style={{ color: "red" }}
                                >
                                    {product.price.toLocaleString("vi-VN")}đ
                                </h5>

                                <p className="card-text text-muted">
                                    <s>
                                        {product.oldPrice.toLocaleString(
                                            "vi-VN",
                                        )}
                                        đ
                                    </s>
                                </p>

                                <Link href="/cart" className="btn btn-danger">
                                    THÊM VÀO GIỎ
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
