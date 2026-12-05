"use client";
import { useState } from "react";
import { useRouter } from "nextjs-toploader/app";
import { toast } from "react-toastify";
import { Product } from "@/types/product";
import { CartItem, CartState } from "@/types/cart";
import { useAppContext } from "@/context/appContext";

const CartAction = ({ product }: { product: Product }) => {
    const [count, setCount] = useState(1);
    const router = useRouter();
    const { setCartQuantity } = useAppContext();

    const addToCart = (product: Product, quantity: number) => {
        const cartItem = JSON.parse(localStorage.getItem("cartItem") ?? '{"data":[],"cartQuantity":0,"total":0}');

        const inCart = cartItem.data.find((item: CartItem) => item.id == product.id);
        if (inCart) {
            const newCartItem = cartItem.data.map((item: CartItem) => {
                if (item.id == product.id) {
                    return { ...item, quantity: item.quantity + quantity };
                }

                return item;
            });

            localStorage.setItem(
                "cartItem",
                JSON.stringify({
                    data: newCartItem,
                    cartQuantity: cartItem.cartQuantity + quantity,
                    total: cartItem.total + product.price * quantity,
                }),
            );

            setCartQuantity(newCartItem.length);
        } else {
            localStorage.setItem(
                "cartItem",
                JSON.stringify({
                    data: [...cartItem.data, { ...product, quantity }],
                    cartQuantity: cartItem.cartQuantity + quantity,
                    total: cartItem.total + product.price * quantity,
                }),
            );

            setCartQuantity(cartItem.data.length + 1);
        }
    };

    return (
        <section>
            <div className="mb-3 d-flex align-items-center gap-2">
                <label htmlFor="quantity" className="form-label mb-0">
                    Số lượng:
                </label>
                <input
                    type="number"
                    className="form-control"
                    id="quantity"
                    defaultValue={1}
                    min={1}
                    style={{ width: "80px" }}
                    onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
                />
            </div>

            <button
                className="btn btn-primary btn-lg mb-3 me-2"
                onClick={() => {
                    addToCart(product, count);
                    router.push("/cart");
                }}
            >
                <i className="bi bi-cart-plus"></i> ĐẶT HÀNG
            </button>

            <button
                className="btn btn-outline-secondary btn-lg mb-3"
                onClick={() => {
                    addToCart(product, count);
                    toast.success("Sản phẩm đã được thêm vào giỏ hàng!");
                }}
            >
                <i className="bi bi-cart"></i> THÊM VÀO GIỎ
            </button>
        </section>
    );
};

export default CartAction;
