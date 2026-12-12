"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { orders } from "@/components/admin/orders/OrderMock";
import OrderTable from "@/components/admin/orders/OrderTable";

const tabNames = [
    { status: "all", label: "Tất cả" },
    { status: "waiting-payment", label: "Chờ thanh toán" },
    { status: "pending-confirmation", label: "Chờ xác nhận" },
    { status: "waiting-pickup", label: "Chờ bàn giao" },
    { status: "in-transit", label: "Đang vận chuyển" },
    { status: "delivered", label: "Đã giao" },
    { status: "canceled", label: "Đã hủy" },
];

export default function OrderTabs() {
    const router = useRouter();
    const params = useSearchParams();
    const status = params.get("status") || "all";

    const changeTab = (s: string) => {
        console.log("click", s);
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
                            {active && (
                                <OrderTable
                                    orders={orders.filter(
                                        (order) => tab.status === "all" || order.status === tab.status
                                    )}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
