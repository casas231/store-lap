"use client";
import { useState } from "react";

const ProductCarousel = (props: any) => {
    const { product } = props;
    const [activeIndex, setActiveIndex] = useState(0);

    const total = product.data.images.length;

    const getImageUrl = product.data.images.map((img: any) => img.url);

    if (total === 0) return null;

    return (
        <div className="col-md-6 mb-4">
            <div
                className="position-relative overflow-hidden w-100 border rounded"
                style={{
                    height: "360px",
                    borderColor: "#e5e5e5",
                    backgroundColor: "#fff",
                }}
            >
                <div
                    className="d-flex h-100"
                    style={{
                        transform: `translateX(-${activeIndex * 100}%)`,
                        transition: "transform 0.35s ease",
                    }}
                >
                    {getImageUrl.map((image: any, index: number) => (
                        <div
                            key={index}
                            className="w-100 h-100 flex-shrink-0 d-flex align-items-center justify-content-center"
                            style={{ cursor: "pointer" }}
                            onClick={() => setActiveIndex(0)}
                        >
                            <img
                                src={image}
                                alt=""
                                style={{
                                    height: "250px",
                                    width: "auto",
                                    maxWidth: "100%",
                                    objectFit: "contain",
                                }}
                            />
                        </div>
                    ))}
                </div>

                {total > 1 && (
                    <>
                        <button
                            type="button"
                            disabled={activeIndex === 0}
                            onClick={() => setActiveIndex((prev) => prev - 1)}
                            aria-label="Previous slide"
                            className="btn btn-light btn-sm position-absolute top-50 translate-middle-y d-flex align-items-center justify-content-center border"
                            style={{
                                left: "12px",
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                color: "#525252",
                                opacity: activeIndex === 0 ? 0.35 : 0.9,
                                zIndex: 2,
                            }}
                        >
                            &#10094;
                        </button>

                        <button
                            type="button"
                            disabled={activeIndex === total - 1}
                            onClick={() => setActiveIndex((prev) => prev + 1)}
                            aria-label="Next slide"
                            className="btn btn-light btn-sm position-absolute top-50 translate-middle-y d-flex align-items-center justify-content-center border"
                            style={{
                                right: "12px",
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                color: "#525252",
                                opacity: activeIndex === total - 1 ? 0.35 : 0.9,
                                zIndex: 2,
                            }}
                        >
                            &#10095;
                        </button>
                    </>
                )}

                {total > 1 && (
                    <div
                        className="position-absolute bottom-0 start-50 translate-middle-x d-flex align-items-center gap-2 mb-2"
                        style={{ zIndex: 2 }}
                    >
                        {getImageUrl.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                aria-label={`Slide ${index + 1}`}
                                onClick={() => setActiveIndex(index)}
                                className="border-0 p-0"
                                style={{
                                    width: activeIndex === index ? "20px" : "10px",
                                    height: "4px",
                                    borderRadius: "2px",
                                    backgroundColor: activeIndex === index ? "#000000" : "#525252",
                                    transition: "all 0.25s ease",
                                    cursor: "pointer",
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div
                className="d-flex gap-2 overflow-x-auto mt-3 pb-2"
                style={{ scrollbarWidth: "thin" }}
            >
                {getImageUrl.map((image: any, index: number) => {
                    const isActive = activeIndex === index;
                    return (
                        <div
                            key={index}
                            className="flex-shrink-0 overflow-hidden rounded d-flex justify-content-center align-items-center"
                            style={{
                                width: "64px",
                                height: "64px",
                                border: isActive ? "2px solid #525252" : "1px solid #d4d4d4",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                            onClick={() => setActiveIndex(index)}
                        >
                            <img
                                src={image}
                                alt=""
                                style={{
                                    height: "45px",
                                    width: "auto",
                                    maxWidth: "100%",
                                    objectFit: "contain",
                                }}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ProductCarousel;
