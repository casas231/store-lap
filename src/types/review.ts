export type Review = {
    id: number;
    product_id: number;
    user_id: number;
    name: string;
    phone: string;
    rating: number;
    content?: string;
    created_at: string;
}