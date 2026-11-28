"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const CartAction = (props: any) => {
    const { product } = props;
    const [count, setCount] = useState(1);
    const router = useRouter();

    const addToCart = (product: any, quantity: number) => {
        const cartItem = JSON.parse(localStorage.getItem("cartItem") ?? '{"data":[],"cartQuantity":0,"total":0}');

        const inCart = cartItem.data.find((item: any) => item.id == product.id);

        if (inCart) {
            const newCartItem = cartItem.data.map((item: any) => {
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
        } else {
            localStorage.setItem(
                "cartItem",
                JSON.stringify({
                    data: [...cartItem.data, { ...product, quantity }],
                    cartQuantity: cartItem.cartQuantity + quantity,
                    total: cartItem.total + product.price * quantity,
                }),
            );
        }
    };

    return (
        <div>
            {/* <div className="flex items-center gap-4 mt-4">
                <div className="text-[20px] font-semibold">Số lượng</div>
                <div className="flex items-center w-fit rounded-lg overflow-hidden border-[1px]">
                    <button
                        onClick={() => setCount((count) => count + 1)}
                        className="flex justify-center items-center w-10 h-12 cursor-pointer active:translate-y-1"
                    >
                        <Plus className="w-6 h-6" />
                    </button>
                    <span className="flex justify-center items-center w-10 h-12 text-[20px]">
                        {count}
                    </span>
                    <button
                        disabled={count == 1}
                        onClick={() => setCount((count) => count - 1)}
                        className="flex justify-center items-center w-10 h-12 cursor-pointer active:translate-y-1"
                    >
                        <Minus className="w-[20px] h-[20px]" />
                    </button>
                </div>
            </div>
            <button
                onClick={() => addToCart(laptop!, count)}
                className="w-70 h-14 bg-[#B71C1C] hover:bg-[#b93636] rounded-lg cursor-pointer mt-4 text-white font-bold text-[18px] active:bg-orange-700 active:translate-y-1"
            >
                Thêm vào giỏ hàng
            </button> */}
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
                    onChange={(e) => setCount(Number(e.target.value))}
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
        </div>
    );
};

export default CartAction;
