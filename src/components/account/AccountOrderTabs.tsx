"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Order } from "@/types/order";
import OrderCard from "@/components/account/OrderCard";

const tabNames = [
    { status: "waiting_payment", label: "Chờ thanh toán" },
    { status: "pending_confirmation", label: "Chờ xác nhận" },
    { status: "waiting_pickup", label: "Chờ bàn giao" },
    { status: "in_transit", label: "Đang vận chuyển" },
    { status: "delivered", label: "Đã giao" },
    { status: "cancelled", label: "Đã hủy" },
];

export default function OrderTabs() {
    const router = useRouter();
    const params = useSearchParams();
    const status = params.get("status") || "waiting_payment";

    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchOrders() {
            setLoading(true);
            setOrders([]);
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/order/${encodeURIComponent(status)}`,
                    {
                        method: "GET",
                        credentials: "include",
                        cache: "no-store",
                        signal: controller.signal,
                    },
                );
                if (!response.ok) throw new Error(`Lỗi: ${response.status}`);

                const result = await response.json();
                setOrders(result.data);
            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") return;
                setOrders([]);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        fetchOrders();
        return () => controller.abort();
    }, [status]);

    const changeTab = (s: string) => {
        router.replace(`/account?view=order&status=${encodeURIComponent(s)}`);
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
                            {active && (
                                <section>
                                    {loading ? (
                                        <p className="mt-3">Đang tải...</p>
                                    ) : orders.length === 0 ? (
                                        <p className="mt-3">Không có đơn hàng nào!</p>
                                    ) : (
                                        orders.map((order) => (
                                            <OrderCard key={order.id} order={order} />
                                        ))
                                    )}
                                </section>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
