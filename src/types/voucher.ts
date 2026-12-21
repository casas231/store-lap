export type Voucher = {
    id: number;
    code: string;
    discount_type: "percent" | "fixed" | string;
    discount_value: number;
    max_discount: number | null;
    min_order_value: number;
    usage_limit: number;
    used_count: number;
    start_date: string;
    end_date: string;
    is_active: number;
}

export type VouchersResponse = {
    data: Voucher[];
}