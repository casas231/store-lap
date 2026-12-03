"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import ProductCard from "./ProductCard";
import Link from "next/link";
import { Product } from "@/types/product";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function ProductSlide({ products }: { products: Product[] }) {
    return (
        <div className="card mt-3">
            <div className="d-flex align-items-center bg-white rounded">
                <span
                    className="d-inline-block px-2 py-2 text-white fw-bold fs-4 bg-success"
                    style={{ borderRadius: "6px 0 6px 0" }}
                >
                    LAPTOP GAMING
                </span>

                <Link
                    href="/collection/laptop-gaming"
                    className="ms-auto me-3 fw-bold text-decoration-none text-success"
                >
                    Xem tất cả »
                </Link>
            </div>

            <Swiper
                modules={[Navigation, Autoplay]}
                className="mx-3 my-3"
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
                {products.map((product: Product) => (
                    <SwiperSlide key={product.id}>
                        <ProductCard product={product} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}