import { Order } from "@/types/order";
import OrderItemsTable from "@/components/admin/orders/OrderItemsTable";

type Props = {
    mode: "add" | "edit";
    order?: Order | null;
}

export default function ModifyOrderModal({ mode, order }: Props) {
    const isEdit = mode === "edit";
    const modalId = mode === "add" ? "addOrderModal" : "modifyOrderModal";

    return (
        <div className="modal fade" id={modalId} data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                    <div className="modal-body mx-3 my-3">
                        <h3 className="modal-title mb-3">Sửa đơn hàng</h3>

                        <form key={order?.id} className="row mt-3 g-3">
                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="payment-status" className="col-sm-3 col-form-label">
                                    TT t.toán
                                </label>
                                <div className="col-sm-9">
                                    <select className="form-select" id="payment-status" aria-label="TT t.toán" defaultValue={order?.payment_status ?? ""}>
                                        <option value="">Chọn trạng thái</option>
                                        <option value="Pending">Chờ t.toán</option>
                                        <option value="Paid">Đã t.toán</option>
                                        <option value="Unpaid">Chưa t.toán</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="status" className="col-sm-3 col-form-label">
                                    TT đơn
                                </label>
                                <div className="col-sm-9">
                                    <select className="form-select" id="status" aria-label="TT đơn" defaultValue={order?.status ?? ""}>
                                        <option value="">Chọn trạng thái</option>
                                        <option value="waiting-payment">Chờ t.toán</option>
                                        <option value="pending-confirmation">Chờ xác nhận</option>
                                        <option value="waiting-pickup">Chờ bàn giao</option>
                                        <option value="in-transit">Đang vận chuyển</option>
                                        <option value="delivered">Đã giao</option>
                                        <option value="canceled">Đã hủy</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="payment-method" className="col-sm-3 col-form-label">
                                    Phương thức
                                </label>
                                <div className="col-sm-9">
                                    <select className="form-select" id="payment-method" aria-label="Phương thức" defaultValue={order?.payment_method ?? ""}>
                                        <option value="">Chọn phương thức</option>
                                        <option value="Offline">Trực tiếp</option>
                                        <option value="Online">Trực tuyến</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-total-payment" className="col-sm-3 col-form-label">
                                    Tổng tiền
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="modify-total-payment"
                                        defaultValue={isEdit ? (order?.total_payment ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-receiver-name" className="col-sm-3 col-form-label">
                                    Tên
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-receiver-name"
                                        defaultValue={isEdit ? (order?.receiver_name ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-receiver-phone" className="col-sm-3 col-form-label">
                                    Số điện thoại
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-receiver-phone"
                                        defaultValue={isEdit ? (order?.receiver_phone ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-receiver-email" className="col-sm-3 col-form-label">
                                    Email
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="modify-receiver-email"
                                        defaultValue={isEdit ? (order?.receiver_email ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-address" className="col-sm-3 col-form-label">
                                    Địa chỉ
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-address"
                                        defaultValue={isEdit ? (order?.address ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-city" className="col-sm-3 col-form-label">
                                    Tỉnh/TP
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-city"
                                        defaultValue={isEdit ? (order?.city ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-ward" className="col-sm-3 col-form-label">
                                    Phuờng/Xã
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-ward"
                                        defaultValue={isEdit ? (order?.ward ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="modify-created-at" className="col-sm-3 col-form-label">
                                    Ngày mua
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="datetime-local"
                                        step="1"
                                        className="form-control"
                                        id="modify-created-at"
                                        defaultValue={isEdit ? (order?.created_at ?? "") : ""}
                                        disabled
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="modify-notes" className="col-sm-3 col-form-label">
                                    Ghi chú
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-notes"
                                        defaultValue={isEdit ? (order?.notes ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <OrderItemsTable items={isEdit ? (order?.items ?? []) : []} />

                            <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                                <button type="submit" className="btn btn-warning">
                                    Sửa đơn hàng
                                </button>
                                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                                    Hủy bỏ
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
