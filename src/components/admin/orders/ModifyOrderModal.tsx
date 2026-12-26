"use client";

import { Order } from "@/types/order";
import OrderItemsTable from "@/components/admin/orders/OrderItemTable";
import { useState } from "react";
import { toast } from "react-toastify";

export default function ModifyOrderModal({ order }: { order: Order | null }) {
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (submitting) return;

        const form = new FormData(e.currentTarget);
        const payload = {
            id: order?.id,
            payment_status: String(form.get("payment_status") ?? ""),
            status: String(form.get("status") ?? ""),
            payment_method: String(form.get("payment_method") ?? ""),
            receiver_name: String(form.get("receiver_name") ?? ""),
            receiver_phone: String(form.get("receiver_phone") ?? ""),
            receiver_email: String(form.get("receiver_email") ?? ""),
            address: String(form.get("address") ?? ""),
            city: String(form.get("city") ?? ""),
            ward: String(form.get("ward") ?? ""),
            notes: String(form.get("notes") ?? ""),
        };

        setSubmitting(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/order`, {
                method: "PUT",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const result = await response.json();
            if (!response.ok) throw new Error(result.message || `Lỗi: ${response.status}`);

            window.location.reload();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Không lưu được đơn hàng");
        } finally {
            setSubmitting(false);
        }
    }

    const toDateTimeLocal = (value?: string) => {
        if (!value) return "";
        const d = new Date(value.replace(" ", "T"));
        if (Number.isNaN(d.getTime())) return "";
        const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
        return local.toISOString().slice(0, 19);
    };

    return (
        <div className="modal fade" id="modifyOrderModal" data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                    <div className="modal-body mx-3 my-3">
                        <h3 className="modal-title mb-3">Sửa đơn hàng</h3>

                        <form key={order?.id} onSubmit={handleSubmit} className="row mt-3 g-3">
                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="payment_status" className="col-sm-3 col-form-label">
                                    TT t.toán
                                </label>
                                <div className="col-sm-9">
                                    <select
                                        className="form-select"
                                        id="payment_status"
                                        name="payment_status"
                                        aria-label="TT t.toán"
                                        defaultValue={order?.payment_status ?? ""}
                                    >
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
                                    <select
                                        className="form-select"
                                        id="status"
                                        name="status"
                                        aria-label="TT đơn"
                                        defaultValue={order?.status ?? ""}
                                    >
                                        <option value="">Chọn trạng thái</option>
                                        <option value="waiting_payment">Chờ t.toán</option>
                                        <option value="pending_confirmation">Chờ xác nhận</option>
                                        <option value="awaiting_pickup">Chờ bàn giao</option>
                                        <option value="inTransit">Đang vận chuyển</option>
                                        <option value="delivered">Đã giao</option>
                                        <option value="cancelled">Đã hủy</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="payment_method" className="col-sm-3 col-form-label">
                                    Phương thức
                                </label>
                                <div className="col-sm-9">
                                    <select
                                        className="form-select"
                                        id="payment_method"
                                        name="payment_method"
                                        aria-label="Phương thức"
                                        defaultValue={order?.payment_method ?? ""}
                                    >
                                        <option value="">Chọn phương thức</option>
                                        <option value="Offline">Trực tiếp</option>
                                        <option value="Online">Trực tuyến</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="total_payment" className="col-sm-3 col-form-label">
                                    Tổng tiền
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="total_payment"
                                        name="total_payment"
                                        defaultValue={order?.total_payment ?? ""}
                                        disabled
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="receiver_name" className="col-sm-3 col-form-label">
                                    Tên
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="receiver_name"
                                        name="receiver_name"
                                        defaultValue={order?.receiver_name ?? ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="receiver_phone" className="col-sm-3 col-form-label">
                                    Số điện thoại
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="tel"
                                        className="form-control"
                                        id="receiver_phone"
                                        name="receiver_phone"
                                        defaultValue={order?.receiver_phone ?? ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="receiver_email" className="col-sm-3 col-form-label">
                                    Email
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="receiver_email"
                                        name="receiver_email"
                                        defaultValue={order?.receiver_email ?? ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="address" className="col-sm-3 col-form-label">
                                    Địa chỉ
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="address"
                                        name="address"
                                        defaultValue={order?.address ?? ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="city" className="col-sm-3 col-form-label">
                                    Tỉnh/TP
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="city"
                                        name="city"
                                        defaultValue={order?.city ?? ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="ward" className="col-sm-3 col-form-label">
                                    Phuờng/Xã
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="ward"
                                        name="ward"
                                        defaultValue={order?.ward ?? ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="created_at" className="col-sm-3 col-form-label">
                                    Ngày mua
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="datetime-local"
                                        step="1"
                                        className="form-control"
                                        id="created_at"
                                        name="created_at"
                                        defaultValue={toDateTimeLocal(order?.created_at ?? "")}
                                        disabled
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="notes" className="col-sm-3 col-form-label">
                                    Ghi chú
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="notes"
                                        name="notes"
                                        defaultValue={order?.notes ?? ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                                <button type="submit" className="btn btn-warning" disabled={submitting}>
                                    Sửa đơn hàng
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    data-bs-dismiss="modal"
                                    disabled={submitting}
                                >
                                    Hủy bỏ
                                </button>
                            </div>
                        </form>

                        <OrderItemsTable items={order?.items ?? []} />
                    </div>
                </div>
            </div>
        </div>
    );
}
