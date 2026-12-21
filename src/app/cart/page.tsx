"use client";
import Link from "next/link";
import Image from "next/image";
import CartModal from "@/components/cart/CartModal";
import CustomerForm from "@/components/cart/CustomerForm";
import { useEffect, useState } from "react";
import { useRouter } from "nextjs-toploader/app";
import { useAppContext } from "@/context/appContext";
import { toast } from "react-toastify";
import { CartItem, CartState } from "@/types/cart";

export default function Page() {
    const { user, isAuth, setCartQuantity } = useAppContext();

    const [cartItem, setCartItem] = useState<CartState>({ data: [], cartQuantity: 0, total: 0 });
    const [quantities, setQuantities] = useState<Record<string, string>>({});
    const [voucherCode, setVoucherCode] = useState<string>("");
    const [validVoucher, setValidVoucher] = useState<boolean>(false);
    const [discountValue, setDiscountValue] = useState(0);

    const router = useRouter();

    useEffect(() => {
        const fetchCartItem = async () => {
            const cartItemFetching: CartState = JSON.parse(
                localStorage.getItem("cartItem") ?? '{"data":[],"cartQuantity":0,"total":0}',
            );

            setCartItem(cartItemFetching);

            if (cartItemFetching.data.length == 0) {
                router.push("/cart/empty");
            }
        };

        fetchCartItem();
    }, []);

    const addToCart = (product: CartItem, quantity: number) => {
        const cartItem: CartState = JSON.parse(
            localStorage.getItem("cartItem") ?? '{"data":[],"cartQuantity":0,"total":0}',
        );

        let oldQuantity = 0;

        const newCartItem = cartItem.data.map((item: CartItem) => {
            if (item.id == product.id) {
                oldQuantity = item.quantity;
                return { ...item, quantity: quantity };
            }
            return item;
        });

        localStorage.setItem(
            "cartItem",
            JSON.stringify({
                data: newCartItem,
                cartQuantity: cartItem.cartQuantity - oldQuantity + quantity,
                total: cartItem.total - oldQuantity * product.price + product.price * quantity,
            }),
        );

        setCartQuantity(newCartItem.length);

        setCartItem({
            data: newCartItem,
            cartQuantity: cartItem.cartQuantity - oldQuantity + quantity,
            total: cartItem.total - oldQuantity * product.price + product.price * quantity,
        });
    };

    const removeItemFromCart = (removeItem: CartItem) => {
        const cartItemFetching: CartState = JSON.parse(
            localStorage.getItem("cartItem") ?? '{"data":[],"cartQuantity":0,"total":0}',
        );

        let oldQuantity = 0;

        const newCartItem = cartItemFetching.data.filter((item: CartItem) => {
            if (item.id == removeItem.id) {
                oldQuantity = item.quantity;
            }

            return item.id !== removeItem.id;
        });

        localStorage.setItem(
            "cartItem",
            JSON.stringify({
                data: newCartItem,
                cartQuantity: cartItem.cartQuantity - oldQuantity,
                total: cartItem.total - oldQuantity * removeItem.price,
            }),
        );

        setCartQuantity(newCartItem.length);

        setCartItem({
            data: newCartItem,
            cartQuantity: cartItem.cartQuantity - oldQuantity,
            total: cartItem.total - oldQuantity * removeItem.price,
        });

        if (newCartItem.length == 0) {
            router.push("/cart/empty");
        }
    };

    const handleApplyVoucher = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/voucher/apply`, {
                credentials: "include",
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ voucher_code: voucherCode, price: cartItem.total }),
            });

            const resData = await response.json();
            if (resData.status == "success") {
                setValidVoucher(true);
                setDiscountValue(resData.data.discount_amount);
                toast.success(resData.message);
            } else {
                toast.error(resData.message);
            }
        } catch (error) {
            console.error(error);
            toast.error("Đã có lỗi xảy ra, vui lòng thử lại sau.");
        }
    };

    const handleClearVoucher = async () => {
        setValidVoucher(false);
        setDiscountValue(0);
        setVoucherCode("");
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!isAuth) {
            toast.error("Vui lòng đăng nhập trước khi đặt hàng.");
            return;
        }

        const formData = new FormData(e.currentTarget);

        const customer = {
            user_id: user?.id,
            name: formData.get("name"),
            phone: formData.get("phone"),
            email: formData.get("email"),
            address: formData.get("address"),
            city: formData.get("city"),
            ward: formData.get("ward"),
            notes: formData.get("notes"),
            cart_items: cartItem.data.map((item: CartItem) => {
                return {
                    product_id: item.id,
                    quantity: item.quantity,
                    price: item.price,
                };
            }),
            voucher_code: voucherCode,
        };

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/order`, {
                credentials: "include",
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(customer),
            });

            const resData = await response.json();
            if (resData.status == "success") {
                toast.success("Đặt hàng thành công.");
                localStorage.removeItem("cartItem");
                setCartItem({ data: [], cartQuantity: 0, total: 0 });
                setCartQuantity(0);

                const responsePayment = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/create_payment_url`, {
                    credentials: "include",
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        orderId: resData.data[0].order_id,
                    }),
                });

                const resPaymentData = await responsePayment.json();
                if (resPaymentData.status == "failed") {
                    return;
                }
                window.location.href = resPaymentData.checkoutUrl;
            } else {
                toast.error(`${resData.error ? Object.values(resData.error)[0] : resData.message}`);
            }
        } catch (error) {
            console.error(error);
            toast.error("Đã có lỗi xảy ra, vui lòng thử lại sau.");
        }

        console.log(customer);
    };

    return (
        <section>
            {/* Thanh điều hướng */}
            <nav aria-label="breadcrumb" className="mt-3">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <Link className="text-decoration-none" href="/">
                            Trang chủ
                        </Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        Thông tin giỏ hàng
                    </li>
                </ol>
            </nav>

            <div className="mt-3 d-flex justify-content-between align-items-center">
                <span className="fw-bold">Giỏ hàng</span>

                {/* Nút xóa toàn bộ giỏ hàng */}
                <button
                    type="button"
                    className="bg-transparent border-0 p-0 text-danger fw-bold"
                    data-bs-toggle="modal"
                    data-bs-target="#deleteCartModal"
                >
                    Xóa toàn bộ giỏ hàng
                </button>
            </div>

            {/* Danh sách sản phẩm trong giỏ hàng */}
            <div className="card mt-3">
                <div className="card-body d-flex flex-column gap-4">
                    {cartItem.data.map((item: CartItem) => {
                        return (
                            <div key={item.id ?? item.sku} className="row cart-item">
                                <div className="col-md-6">
                                    <div className="d-flex align-items-center gap-3">
                                        <Image
                                            src={item.images?.[0]?.url}
                                            alt="Cart"
                                            className="object-fit-contain"
                                            width={75}
                                            height={75}
                                        />

                                        <div className="d-flex flex-column">
                                            <Link
                                                href={`/${item.sku}`}
                                                className="fw-bold text-decoration-none text-dark"
                                            >
                                                {item.name}
                                            </Link>

                                            <span>
                                                <span className="fw-bold">Bảo hành: </span>
                                                <span className="text-danger">{item.warranty} tháng</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-md-2 d-flex justify-content-center align-items-center">
                                    <p className="mb-0">{item.price.toLocaleString("vi-VN")}đ</p>
                                </div>

                                <div className="col-md-1 d-flex justify-content-center align-items-center">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id={`quantity-${item.id}`}
                                        min={1}
                                        style={{ width: "80px" }}
                                        value={quantities[item.id] ?? String(item.quantity)}
                                        onChange={(e) => {
                                            const value = e.target.value;

                                            setQuantities((prev) => ({
                                                ...prev,
                                                [item.id]: value,
                                            }));

                                            if (value !== "" && Number(value) >= 1) {
                                                addToCart(item, Number(value));
                                            }
                                        }}
                                        onBlur={() => {
                                            const value = quantities[item.id];

                                            if (!value || Number(value) < 1) {
                                                setQuantities((prev) => ({
                                                    ...prev,
                                                    [item.id]: String(item.quantity),
                                                }));
                                            }
                                        }}
                                    />
                                </div>

                                <div className="col-md-2 d-flex justify-content-center align-items-center">
                                    <strong>{(item.quantity * item.price).toLocaleString("vi-VN")}đ</strong>
                                </div>

                                <div className="col-md-1 d-flex justify-content-center align-items-center">
                                    <button
                                        type="button"
                                        className="bg-transparent border-0 p-0"
                                        onClick={() => {
                                            if (confirm(`Bạn có chắc chắn muốn xóa sản phẩm ${item.name}?`)) {
                                                void removeItemFromCart(item);
                                            }
                                        }}
                                    >
                                        <i className="bi bi-trash"></i>
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <hr></hr>

                <h6 className="text-end me-3 mb-3">
                    Tổng tiền: <span className="h5 fw-bold text-danger">{cartItem.total.toLocaleString("vi-VN")}đ</span>
                </h6>
            </div>

            {/* Thông tin người mua & áp voucher */}
            <form className="card mt-3" onSubmit={handleSubmit}>
                <div className="card-body">
                    <div className="row">
                        <CustomerForm />

                        <div className="col-md-6 payment-info">
                            <h5>TỔNG TIỀN</h5>

                            <div className="input-group mb-3 mt-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Mã Voucher"
                                    aria-label="Mã Voucher"
                                    aria-describedby="voucher"
                                    disabled={validVoucher}
                                    value={voucherCode}
                                    onChange={(e) => setVoucherCode(String(e.target.value))}
                                />
                                {!validVoucher ? (
                                    <button
                                        className="btn btn-primary"
                                        type="button"
                                        id="voucher"
                                        onClick={handleApplyVoucher}
                                    >
                                        <i className="bi bi-ticket-detailed me-2"></i>
                                        Áp dụng mã voucher
                                    </button>
                                ) : (
                                    <button
                                        className="btn btn-primary"
                                        type="button"
                                        id="voucher"
                                        onClick={handleClearVoucher}
                                    >
                                        <i className="bi bi-ticket-detailed me-2"></i>
                                        Xóa
                                    </button>
                                )}
                            </div>

                            <div className="mt-3 d-flex justify-content-between align-items-center">
                                <span>Tổng cộng</span>
                                <span>{cartItem.total.toLocaleString("vi-VN")}đ</span>
                            </div>

                            <div className="d-flex justify-content-between align-items-center">
                                <span>Giảm giá Voucher</span>
                                <span>{discountValue.toLocaleString("vi-VN")}đ</span>
                            </div>

                            <div className="d-flex justify-content-between align-items-center">
                                <span className="fw-bold">Thành tiền</span>
                                <span className="h5 fw-bold text-danger">
                                    {Math.max(0, cartItem.total - discountValue).toLocaleString("vi-VN")}đ
                                </span>
                            </div>

                            <div className="d-flex justify-content-between align-items-center">
                                <span></span>
                                <span>(Giá đã bao gồm VAT)</span>
                            </div>

                            <div className="form-check mt-3">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value=""
                                    id="acceptTerms"
                                    required
                                />
                                <label className="form-check-label fw-bold" htmlFor="acceptTerms">
                                    Tôi đã đọc và đồng ý với các Điều kiện giao dịch chung của website
                                </label>
                            </div>

                            {/* In các file báo giá */}
                            <div className="row mt-3 g-2">
                                <div className="d-grid col-12 col-md-6">
                                    <button type="button" className="btn btn-dark fw-bold">
                                        <i className="bi bi-printer me-2"></i>IN BÁO GIÁ
                                    </button>
                                </div>

                                <div className="d-grid col-12 col-md-6">
                                    <button type="button" className="btn btn-dark fw-bold">
                                        <i className="bi bi-file-earmark-excel me-2"></i>
                                        TẢI FILE EXCEL
                                    </button>
                                </div>
                            </div>

                            {/* Nút đặt mua */}
                            <div className="d-grid mt-2">
                                <button type="submit" className="btn btn-danger fw-bold">
                                    <i className="bi bi-check2 me-2"></i>ĐẶT HÀNG
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </form>

            <CartModal />
        </section>
    );
}
