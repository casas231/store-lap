"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";

import "swiper/css";

export default function Banner() {
    return (
        <Swiper
            className="rounded mt-3"
            modules={[Autoplay]}
            slidesPerView={1}
            loop
            grabCursor
            speed={900}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
        >
            <SwiperSlide>
                <Image
                    src="/images/banners/b1.webp"
                    className="d-block w-100 h-auto"
                    alt="B1"
                    width={2856}
                    height={1087}
                    loading="eager"
                    sizes="100vw"
                />
            </SwiperSlide>

            <SwiperSlide>
                <Image
                    src="/images/banners/b2.webp"
                    className="d-block w-100 h-auto"
                    alt="B2"
                    width={2856}
                    height={1087}
                    sizes="100vw"
                />
            </SwiperSlide>

            <SwiperSlide>
                <Image
                    src="/images/banners/b3.webp"
                    className="d-block w-100 h-auto"
                    alt="B3"
                    width={2856}
                    height={1087}
                    sizes="100vw"
                />
            </SwiperSlide>
        </Swiper>
    );
}