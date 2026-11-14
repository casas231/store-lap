export interface Product {
    id: number;
    slug: string;
    name: string;
    price: number;
    oldPrice: number;
    image: string;
    thumbnails: string[];
    warranty: number;
}

export const products: Product[] = [
    {
        id: 1,
        slug: "macbook-neo-13-inch-a18-pro-8gb-256gb",
        name: "MacBook Neo 13 inch A18 Pro 8GB/256GB",
        price: 18290000,
        oldPrice: 19490000,
        image: "/images/products/1/laptop.webp",
        thumbnails: [
            "/images/products/1/laptop1.webp",
            "/images/products/1/laptop2.webp",
            "/images/products/1/laptop3.webp",
            "/images/products/1/laptop4.webp",
        ],
        warranty: 12,
    },
    {
        id: 2,
        slug: "lenovo-ideapad-slim-3-15iwc11-core-5-320-83rr00cvvn",
        name: "Lenovo Ideapad Slim 3 15IWC11 - 83RR00CVVN (Core 5 320, 8GB, 512GB, WUXGA, Win11)",
        price: 18990000,
        oldPrice: 25990000,
        image: "/images/products/2/laptop.webp",
        thumbnails: [
            "/images/products/2/laptop1.webp",
            "/images/products/2/laptop2.webp",
            "/images/products/2/laptop3.webp",
            "/images/products/2/laptop4.webp",
        ],
        warranty: 24,
    },
    {
        id: 3,
        slug: "thunderobot-gaming-911-s-i5-13420h",
        name: "Thunderobot Gaming 911 S (i5 13420H, 16GB, 512GB, RTX 3050 4GB, Full HD 144Hz, Win11Pro)",
        price: 24790000,
        oldPrice: 27690000,
        image: "/images/products/3/laptop.png",
        thumbnails: [
            "/images/products/3/laptop1.webp",
            "/images/products/3/laptop2.webp",
            "/images/products/3/laptop3.webp",
            "/images/products/3/laptop4.webp",
        ],
        warranty: 24,
    },
    {
        id: 4,
        slug: "acer-aspire-lite-15-al15-53p-56ec-core-5-120u-nx-dg3sv-002-16g",
        name: "Acer Aspire Lite 15 AL15-53P-56EC - NX.DG3SV.002.16G (Core 5 120U, 16GB, 512GB, Full HD, Win11)",
        price: 18990000,
        oldPrice: 24990000,
        image: "/images/products/4/laptop.png",
        thumbnails: [
            "/images/products/4/laptop1.webp",
            "/images/products/4/laptop2.webp",
            "/images/products/4/laptop3.webp",
            "/images/products/4/laptop4.webp",
        ],
        warranty: 12,
    },
    {
        id: 5,
        slug: "acer-gaming-nitro-propanel-anv15-52-78md-core-7-240h-nh-qz9sv-007",
        name: "Acer Gaming Nitro ProPanel ANV15-52-78MD - NH.QZ9SV.007 (Core 7 240H, 16GB, 512GB, RTX 5050 8GB, Full HD 180Hz, Win11)",
        price: 39140000,
        oldPrice: 43990000,
        image: "/images/products/5/laptop.png",
        thumbnails: [
            "/images/products/5/laptop1.webp",
            "/images/products/5/laptop2.webp",
            "/images/products/5/laptop3.webp",
            "/images/products/5/laptop4.webp",
        ],
        warranty: 24,
    },
];
