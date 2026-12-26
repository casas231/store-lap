"use client";

import { useRouter, useSearchParams } from "next/navigation";
import OrderTable from "@/components/admin/orders/OrderTable";
import type { Order, OrdersResponse } from "@/types/order";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const tabNames = [
    { status: "all", label: "Tất cả" },
    { status: "waiting_payment", label: "Chờ thanh toán" },
    { status: "pending_confirmation", label: "Chờ xác nhận" },
    { status: "awaiting_pickup", label: "Chờ bàn giao" },
    { status: "inTransit", label: "Đang vận chuyển" },
    { status: "delivered", label: "Đã giao" },
    { status: "cancelled", label: "Đã hủy" },
];

export default function OrderTabs() {
    const router = useRouter();
    const params = useSearchParams();
    const status = params.get("status") || "all";

    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchOrders() {
            setLoading(true);
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/orders/${encodeURIComponent(status)}`,
                    {
                        method: "GET",
                        credentials: "include",
                        cache: "no-store",
                        signal: controller.signal,
                    },
                );

                if (!response.ok) throw new Error(`Lỗi: ${response.status}`);

                const result: OrdersResponse = await response.json();
                setOrders(result.data);
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    console.error("Lỗi API:", error);
                    setOrders([]);
                    toast.error("Không thể tải danh sách đơn hàng.");
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        fetchOrders();
        return () => controller.abort();
    }, [status]);

    async function handleDeleteOrder(id: number) {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/order`, {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id }),
            });

            const result: { message: string } = await response.json();
            if (!response.ok) throw new Error(result.message || `Lỗi: ${response.status}`);

            setOrders((current) => current.filter((order) => order.id !== id));
            toast.success(result.message || "Xóa đơn hàng thành công.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Không thể xóa đơn hàng.");
        }
    }

    const changeTab = (s: string) => {
        router.replace(s === "all" ? "/admin/orders" : `/admin/orders?status=${s}`);
    };

    return (
        <section>
            <nav>
                <div className="nav nav-tabs mt-3" id="nav-tab" role="tablist">
                    {tabNames.map((tab) => (
                        <button
                            key={tab.status}
                            id={`nav-${tab.status}-tab`}
                            className={`nav-link ${status === tab.status ? "active" : ""}`}
                            type="button"
                            role="tab"
                            aria-controls={`nav-${tab.status}`}
                            aria-selected={status === tab.status}
                            onClick={() => changeTab(tab.status)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </nav>

            <div className="tab-content" id="nav-tabContent">
                {tabNames.map((tab) => {
                    const active = status === tab.status;
                    return (
                        <div
                            key={tab.status}
                            className={`tab-pane fade ${active ? "show active" : ""}`}
                            id={`nav-${tab.status}`}
                            role="tabpanel"
                            aria-labelledby={`nav-${tab.status}-tab`}
                            tabIndex={0}
                        >
                            {active &&
                                (loading ? (
                                    <p className="mt-3">Đang tải...</p>
                                ) : orders.length === 0 ? (
                                    <p className="mt-3">Chưa có đơn hàng</p>
                                ) : (
                                    <OrderTable
                                        orders={orders.filter(
                                            (order) => tab.status === "all" || order.status === tab.status,
                                        )}
                                        onDelete={handleDeleteOrder}
                                    />
                                ))}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
