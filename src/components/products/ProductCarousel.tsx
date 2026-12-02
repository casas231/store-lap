"use client";
import { useState } from "react";
import { ProductDetailResponse, ProductImage } from "@/types/product";
import Image from "next/image";

export default function ProductCarousel({ product }: { product: ProductDetailResponse }) {
    const getImageUrl = product.data.images.map((img: ProductImage) => img.url).slice(1);
    const [mainImage, setMainImage] = useState<string>(getImageUrl[0] ?? "");

    const total = product.data.images.length;
    if (total === 0) {
        return null;
    }

    return (
        <div className="col-md-6 mb-4">
            <Image
                src={mainImage}
                alt="Laptop"
                className="img-fluid rounded mb-3 product-image"
                id="mainImage"
                width={1020}
                height={680}
                sizes="(max-width: 767px) 100vw, 50vw"
            />

            <div className="d-flex justify-content-between gap-2">
                {getImageUrl.map((src: string, index: number) => (
                    <Image
                        key={src}
                        src={src}
                        alt={`Thumbnail ${index + 1}`}
                        className={`rounded ${mainImage === src ? "border border-primary" : ""}`}
                        style={{ cursor: "pointer", maxWidth: "22%", height: "auto" }}
                        width={1020}
                        height={680}
                        sizes="(max-width: 767px) 22vw, 150px"
                        onClick={() => setMainImage(src)}
                    />
                ))}
            </div>
        </div>
    );
}
