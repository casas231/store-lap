export interface Product {
    id: number;
    name: string;
    price: number;
    oldPrice?: number;
    image: string;
    href: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "PC CHƠI GAME HIỆU SUẤT CAO RTX 3060 12GB - i5 12400F",
        price: 22280000,
        oldPrice: 23990000,
        image: "/images/products/1/pc.jpg",
        href: "/test"
    },
    {
        id: 2,
        name: "PC TTG DESIGNER -3D RENDER - EDIT VIDEO i7 14700KF - RTX 5070 12GB",
        price: 40300000,
        oldPrice: 45700000,
        image: "/images/products/2/pc.jpg",
        href: "/test"
    }
]