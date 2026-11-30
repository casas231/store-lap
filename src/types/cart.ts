import { Product } from "./product";

export type CartItem = Product & {
    quantity: number;
};

export type CartState = {
    data: CartItem[];
    cartQuantity: number;
    total: number;
};
