"use client";
import { useRouter } from "nextjs-toploader/app";
import { useAppContext } from "@/context/appContext";

export default function CartModal() {
    const router = useRouter();
    const emptyCart = () => {
        const cartItem = JSON.parse('{"data":[],"cartQuantity":0,"total":0}');

        localStorage.setItem("cartItem", JSON.stringify(cartItem));
    };
    const { setCartQuantity } = useAppContext();

    return (
        <div className="modal fade" id="deleteCartModal" data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-body text-center">
                        <i className="bi bi-question-circle-fill text-danger me-2" style={{ fontSize: "3.5rem" }}></i>

                        <h1 className="modal-title fs-5 mb-3" id="deleteCartModalLabel">
                            Xóa giỏ hàng
                        </h1>

                        <p>Bạn muốn xóa toàn bộ giỏ hàng?</p>
                    </div>

                    <div className="modal-footer">
                        {/* Chuyển giỏ hàng sang empty */}
                        <button
                            type="button"
                            className="btn btn-danger"
                            data-bs-dismiss="modal"
                            onClick={() => {
                                emptyCart();
                                setCartQuantity(0);
                                router.push("/cart/empty");
                            }}
                        >
                            Xác nhận
                        </button>

                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                            Hủy bỏ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
