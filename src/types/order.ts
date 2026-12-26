import { Product } from "./product";

export type Order = {
    id: number;
    order_id: number;
    user_id: number;
    payment_status: string;
    status: string;
    payment_method: string;
    total_payment: number;
    receiver_name: string;
    receiver_phone: string;
    receiver_email: string;
    address: string;
    city: string;
    ward: string;
    created_at: string;
    notes?: string;
    items?: OrderItems[];
};

export type OrdersResponse = {
    data: Order[];
};

export type OrderItems = {
    id: number;
    order_id: number;
    product_id: number;
    quantity: number;
    price: number;
    product?: Product;
}
