export type Review = {
    id: number;
    product_id: number;
    user_id: number;
    name: string;
    phone: string;
    rating: number;
    content: string | null;
    created_at: string;
};

export type ReviewsResponse = {
    status: "success";
    data: Review[];
    summary: {
        total: number;
        average: number;
        breakdown: {
            star: 1 | 2 | 3 | 4 | 5;
            count: number;
            percent: number;
        }[];
    };
};
