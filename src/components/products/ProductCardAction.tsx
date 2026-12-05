"use client";
import { toast } from "react-toastify";
import { Product } from "@/types/product";
import { CartItem, CartState } from "@/types/cart";
import { useAppContext } from "@/context/appContext";

const ProductCardAction = ({ product }: { product: Product }) => {
    const { setCartQuantity } = useAppContext();

    const addToCart = (product: Product) => {
        const cartItem = JSON.parse(localStorage.getItem("cartItem") ?? '{"data":[],"cartQuantity":0,"total":0}');

        const inCart = cartItem.data.find((item: CartItem) => item.id == product.id);
        if (inCart) {
            const newCartItem = cartItem.data.map((item: CartItem) => {
                if (item.id == product.id) {
                    return { ...item, quantity: item.quantity + 1 };
                }

                return item;
            });

            localStorage.setItem(
                "cartItem",
                JSON.stringify({
                    data: newCartItem,
                    cartQuantity: cartItem.cartQuantity + 1,
                    total: cartItem.total + product.price,
                }),
            );

            setCartQuantity(newCartItem.length);
        } else {
            localStorage.setItem(
                "cartItem",
                JSON.stringify({
                    data: [...cartItem.data, { ...product, quantity: 1 }],
                    cartQuantity: cartItem.cartQuantity + 1,
                    total: cartItem.total + product.price,
                }),
            );

            setCartQuantity(cartItem.data.length + 1);
        }
    };

    return (
        <button
            className="btn btn-danger btn-sm"
            onClick={() => {
                addToCart(product);
                toast.success("Sản phẩm đã được thêm vào giỏ hàng!");
            }}
        >
            <i className="bi bi-cart" />
        </button>
    );
};

export default ProductCardAction;
