"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import ProductCard from "./ProductCard";
import Link from "next/link";
import { Product } from "@/types/product";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Props = {
    products: Product[];
    category: string;
};

const categoryName: Record<string, string> = {
    "laptop,gaming": "LAPTOP GAMING",
    "laptop,office": "LAPTOP VĂN PHÒNG",
    "laptop,graphic": "LAPTOP ĐỒ HỌA",
    "laptop,workstation": "LAPTOP WORKSTATION",
};

export default function ProductSlide({ products, category }: Props) {
    return (
        <div className="card mt-3 border-0 border-md">
            <div className="d-flex align-items-center bg-white rounded">
                <span className="d-inline-block px-2 py-2 text-white fw-bold fs-4 bg-success rounded">
                    {categoryName[category]}
                </span>

                <Link
                    href={`/collection/${category.replace(",", "-")}`}
                    className="ms-auto me-3 fw-bold text-decoration-none text-success d-none d-md-block"
                >
                    Xem tất cả <i className="bi bi-chevron-double-right"></i>
                </Link>
            </div>

            <Swiper
                modules={[Navigation, Autoplay]}
                className="mx-0 my-3"
                slidesPerView={2}
                spaceBetween={16}
                grabCursor={true}
                rewind={true}
                speed={900}
                slidesPerGroup={1}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                breakpoints={{
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 5 },
                }}
            >
                {products
                    .filter((product: Product) => product.category === category)
                    .map((product: Product) => (
                        <SwiperSlide key={product.id}>
                            <ProductCard product={product} />
                        </SwiperSlide>
                    ))}
            </Swiper>

            <div className="d-flex justify-content-center d-md-none">
                <Link
                    href={`/collection/${category.replace(",", "-")}`}
                    className="btn btn-outline-success rounded-pill fw-semibold"
                >
                    Xem tất cả <i className="bi bi-chevron-double-right"></i>
                </Link>
            </div>
        </div>
    );
}
