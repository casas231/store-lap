"use client";

import { useState } from "react";
import { OrderItems } from "@/types/order";
import { toast } from "react-toastify";

export default function OrderItemTable({ items }: { items: OrderItems[] }) {
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!confirm("Bạn có chắc chắn muốn sửa sản phẩm này?")) return;
        if (submitting) return;

        const form = new FormData(e.currentTarget);
        const payload = {
            id: Number(form.get("id")),
            product_id: Number(form.get("product_id")),
            quantity: Number(form.get("quantity")),
            price: Number(form.get("price")),
        };

        setSubmitting(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/order-item`, {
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
            toast.error(error instanceof Error ? error.message : "Không cập nhật được sản phẩm.");
        } finally {
            setSubmitting(false);
        }
    }

    async function handleDelete(id: number) {
        if (submitting) return;

        setSubmitting(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/order-item`, {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id }),
            });

            const result: { message: string } = await response.json();
            if (!response.ok) throw new Error(result.message || `Lỗi: ${response.status}`);

            window.location.reload();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Không xóa được sản phẩm.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className="table-responsive">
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
                            <th scope="row" className="align-middle">
                                {item.id}
                            </th>
                            <td className="align-middle">{item.order_id}</td>
                            <td>
                                <input
                                    form={`order_item-${item.id}`}
                                    type="number"
                                    className="form-control"
                                    name="product_id"
                                    defaultValue={item.product_id}
                                    required
                                />
                            </td>
                            <td>
                                <input
                                    form={`order_item-${item.id}`}
                                    type="number"
                                    className="form-control"
                                    name="quantity"
                                    min={1} step={1}
                                    defaultValue={item.quantity}
                                    required
                                />
                            </td>
                            <td>
                                <input
                                    form={`order_item-${item.id}`}
                                    type="number"
                                    className="form-control"
                                    name="price"
                                    min={0}
                                    defaultValue={item.price}
                                    required
                                />
                            </td>
                            <td className="align-middle">
                                <div className="d-flex align-items-center gap-3">
                                    <form id={`order_item-${item.id}`} className="m-0" onSubmit={handleSubmit}>
                                        <input type="hidden" name="id" value={item.id} />
                                        <button
                                            type="submit"
                                            className="bg-transparent border-0 p-0 text-primary fw-bold"
                                            disabled={submitting}
                                        >
                                            Sửa
                                        </button>
                                    </form>

                                    <button
                                        type="button"
                                        className="bg-transparent border-0 p-0 text-danger fw-bold"
                                        onClick={() => {
                                            if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
                                                void handleDelete(item.id);
                                            }
                                        }}
                                        disabled={submitting}
                                    >
                                        Xóa
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
