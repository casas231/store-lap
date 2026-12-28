export type ProductImage = {
    url: string;
};

export type Product = {
    id: number;
    sku: string;
    name: string;
    cpu: string;
    card: string;
    ram: string;
    storage: string;
    screen: string;
    battery: string;
    weight: string;
    os: string;
    price: number;
    stock: number;
    original_price: number;
    category: string;
    warranty: string;
    images: ProductImage[];
};

export type ProductsResponse = {
    data: Product[];
    total?: number;
};

export type ProductDetailResponse = {
    data: Product;
};
