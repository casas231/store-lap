"use client";
import { useState } from "react";

export default function ProductCarousel(props: any) {
    const { product } = props;

    const getImageUrl = product.data.images.map((img: any) => img.url).slice(1);
    const [mainImage, setMainImage] = useState(getImageUrl[0]);

    const total = product.data.images.length - 1;
    if (total === 0) {
        return null;
    }

    return (
        <div className="col-md-6 mb-4">
            <img src={mainImage} alt="Laptop" className="img-fluid rounded mb-3 product-image" id="mainImage" />

            <div className="d-flex justify-content-between gap-2">
                {getImageUrl.map((src: string, index: number) => (
                    <img
                        key={index}
                        src={src}
                        alt={`Thumbnail ${index + 1}`}
                        className={`thumbnail rounded cursor-pointer ${mainImage === src ? "active border border-primary" : ""}`}
                        style={{ cursor: "pointer", maxWidth: "22%" }}
                        onClick={() => setMainImage(src)}
                    />
                ))}
            </div>
        </div>
    );
}
