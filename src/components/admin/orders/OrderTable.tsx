"use client";

import { useState } from "react";
import { Order } from "@/types/order";
import ModifyOrderModal from "@/components/admin/orders/ModifyOrderModal";

type Props = {
    orders: Order[];
    onDelete: (id: number) => Promise<void>;
};

const orderStatusLabel: Record<Order["status"], string> = {
    waiting_payment: "Chờ thanh toán",
    pending_confirmation: "Chờ xác nhận",
    awaiting_pickup: "Chờ bàn giao",
    inTransit: "Đang vận chuyển",
    delivered: "Đã giao",
    cancelled: "Đã hủy",
};

export default function OrderTable({ orders, onDelete }: Props) {
    const [selected, setSelected] = useState<Order | null>(null);

    return (
        <section className="table-responsive">
            <table className="table">
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Mã đơn</th>
                        <th scope="col">Số hàng</th>
                        <th scope="col">Trạng thái t.toán</th>
                        <th scope="col">Trạng thái đơn</th>
                        <th scope="col">Phương thức</th>
                        <th scope="col">Tổng tiền</th>
                        <th scope="col">Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.map((order) => (
                        <tr key={order.id}>
                            <th scope="row">{order.id}</th>
                            <td>{order.order_id}</td>
                            <td>{order.items?.length ?? 0}</td>
                            <td>{order.payment_status}</td>
                            <td>{orderStatusLabel[order.status]}</td>
                            <td>{order.payment_method}</td>
                            <td>{order.total_payment.toLocaleString("vi-VN")}đ</td>
                            <td>
                                <button
                                    type="button"
                                    className="bg-transparent border-0 p-0 me-3 text-primary fw-bold"
                                    data-bs-toggle="modal"
                                    data-bs-target="#modifyOrderModal"
                                    onClick={() => setSelected(order)}
                                >
                                    Sửa
                                </button>

                                <button
                                    type="button"
                                    className="bg-transparent border-0 p-0 text-danger fw-bold"
                                    onClick={() => {
                                        if (confirm(`Bạn có chắc chắn muốn xóa đơn hàng ${order.order_id}?`)) {
                                            void onDelete(order.id);
                                        }
                                    }}
                                >
                                    Xóa
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <ModifyOrderModal order={selected} />
        </section>
    );
}
