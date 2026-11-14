"use client";

import { useState } from "react";

type Props = {
    image: string;
    thumbnails: string[];
};

export default function ProductGallery({ image, thumbnails }: Props) {
    const [mainImage, setMainImage] = useState(image);

    return (
        <div className="col-md-6 mb-4">
            <img
                src={mainImage}
                alt="Laptop"
                className="img-fluid rounded mb-3 product-image"
                id="mainImage"
            />

            <div className="d-flex justify-content-between gap-2">
                {thumbnails.map((src, index) => (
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
