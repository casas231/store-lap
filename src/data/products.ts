export interface Product {
    id: number;
    slug: string;
    name: string;
    price: number;
    oldPrice?: number;
    image: string;
    thumbnails?: string[];
    warranty?: number;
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
        warranty: 12
    },
    {
        id: 2,
        slug: "lenovo-ideapad-slim-3-15iwc11-core-5-320-83rr00cvvn",
        name: "Laptop Lenovo Ideapad Slim 3 15IWC11 - 83RR00CVVN (Core 5 320, 8GB, 512GB, WUXGA, Win11)",
        price: 18990000,
        oldPrice: 25990000,
        image: "/images/products/2/laptop.webp",
        thumbnails: [
            "/images/products/2/laptop1.webp",
            "/images/products/2/laptop2.webp",
            "/images/products/2/laptop3.webp",
            "/images/products/2/laptop4.webp",
        ],
        warranty: 24
    }
]