"use client";

import { useState } from "react";
import { Order, OrderItems } from "@/types/order";

export default function OrderItemsTable({ items }: { items: OrderItems[] }) {
    const [selected, setSelected] = useState<OrderItems | null>(null);
    
    return (
        <table className="table mt-3">
            <thead>
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Mã đơn hàng</th>
                    <th scope="col">Mã sản phẩm</th>
                    <th scope="col">Số lượng</th>
                    <th scope="col">Giá</th>
                    <th scope="col">Hành động</th>
                </tr>
            </thead>

            <tbody>
                {items.map((item) => (
                    <tr key={item.id}>
                        <th scope="row">{item.id}</th>
                        <td>{item.order_id}</td>
                        <td>{item.product_id}</td>
                        <td>{item.quantity}</td>
                        <td>{item.price.toLocaleString("vi-VN")}đ</td>
                        <td>
                            <button 
                                type="button" 
                                className="bg-transparent border-0 p-0 me-3 text-primary fw-bold"
                                data-bs-toggle="modal"
                                data-bs-target="#modifyOrderItemsModal"
                                onClick={() => setSelected(item)}
                            >
                                Sửa
                            </button>

                            <button type="button" className="bg-transparent border-0 p-0 text-danger fw-bold">
                                Xóa
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}