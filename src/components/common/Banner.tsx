"use client";

import { useEffect } from "react";
import Image from "next/image";

export default function Banner() {
    useEffect(() => {
        let cancelled = false;

        import("bootstrap").then(({ Carousel }) => {
            if (cancelled) return;

            const element = document.getElementById("Banner");
            if (element) {
                Carousel.getOrCreateInstance(element, { interval: 3000, pause: false }).cycle();
            }
        });

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <div id="Banner" className="carousel slide mt-3">
            <div className="carousel-inner rounded">
                <div className="carousel-item active">
                    <Image
                        src="/images/banners/b1.jpg"
                        className="d-block w-100 h-auto"
                        alt="B1"
                        width={2856}
                        height={1087}
                        priority
                        sizes="100vw"
                    />
                </div>

                <div className="carousel-item">
                    <Image
                        src="/images/banners/b2.jpg"
                        className="d-block w-100 h-auto"
                        alt="B2"
                        width={2856}
                        height={1087}
                        sizes="100vw"
                    />
                </div>

                <div className="carousel-item">
                    <Image
                        src="/images/banners/b3.jpg"
                        className="d-block w-100 h-auto"
                        alt="B3"
                        width={2856}
                        height={1087}
                        sizes="100vw"
                    />
                </div>
            </div>

            <button className="carousel-control-prev" type="button" data-bs-target="#Banner" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true" />
                <span className="visually-hidden">Trước</span>
            </button>

            <button className="carousel-control-next" type="button" data-bs-target="#Banner" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true" />
                <span className="visually-hidden">Sau</span>
            </button>
        </div>
    );
}
