export type Order = {
    id: number;
    order_id: number;
    payment_status: "Pending" | "Paid" | "Unpaid";
    status:
        | "waiting-payment"
        | "pending-confirmation"
        | "waiting-pickup"
        | "in-transit"
        | "delivered"
        | "canceled";
    payment_method: "Offline" | "Online";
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

export type OrderItems = {
    id: number;
    order_id: number;
    product_id: number;
    quantity: number;
    price: number;
}
