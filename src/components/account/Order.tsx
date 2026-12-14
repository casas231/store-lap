import orders from "@/data/orders.json";
import Image from "next/image";
import Link from "next/link";

const orderStatusLabel: Record<string, string> = {
    "waiting-payment": "Chờ thanh toán",
    "pending-confirmation": "Chờ xác nhận",
    "waiting-pickup": "Chờ bàn giao",
    "in-transit": "Đang vận chuyển",
    delivered: "Đã giao",
    canceled: "Đã hủy",
};

export default function Order() {
    const userOrders = orders.filter((o) => o.user_id === 1);

    return (
        <div className="order mx-3 my-3">
            <h3 className="mt-3">Đơn hàng của tôi</h3>

            {userOrders.length > 0 ? (
                userOrders.map((order) => (
                    <Link
                        key={order.id}
                        href={`/account/order-detail?order-id=${order.order_id}`}
                        className="d-block text-reset text-decoration-none"
                    >
                        <div className="mt-3 rounded border px-1 py-1 px-md-3 py-md-2">
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-1 gap-md-0">
                                    <span className="d-flex gap-1">
                                        <span className="text-muted">Đơn hàng:</span>
                                        <span className="fw-bold">#{order.order_id}</span>
                                    </span>

                                    <i
                                        className="bi bi-circle-fill opacity-25 mx-2 d-none d-md-inline"
                                        style={{ fontSize: "7px" }}
                                    />

                                    <span className="d-flex gap-1">
                                        <span className="text-muted">Ngày đặt hàng:</span>
                                        <span className="fw-bold">
                                            {new Date(order.created_at).toLocaleDateString("vi-VN")}
                                        </span>
                                    </span>
                                </div>

                                {order.status === "delivered" ? (
                                    <span className="badge d-inline-flex align-items-center bg-success-subtle text-success-emphasis">
                                        {orderStatusLabel[order.status]}
                                    </span>
                                ) : order.status === "canceled" ? (
                                    <span className="badge d-inline-flex align-items-center bg-danger-subtle text-danger-emphasis">
                                        {orderStatusLabel[order.status]}
                                    </span>
                                ) : (
                                    <span className="badge d-inline-flex align-items-center bg-warning-subtle text-warning-emphasis">
                                        {orderStatusLabel[order.status]}
                                    </span>
                                )}
                            </div>

                            <div className="d-flex flex-column flex-md-row justify-content-between align-items-stretch align-items-md-center gap-2 mt-2">
                                <div className="d-flex align-items-center gap-2">
                                    <Image src="/images/placeholder.webp" alt="Product Image" width={64} height={64} />
                                    <div>
                                        <p className="mb-1 fw-bold text-break">TÊN SẢN PHẨM</p>
                                        <p className="mb-1 fw-bold small">
                                            {order.total_payment.toLocaleString("vi-VN")}đ
                                        </p>
                                        {order.items.length > 1 && (
                                            <p className="mb-0 small">Cùng {order.items.length - 1} sản phẩm khác</p>
                                        )}
                                    </div>
                                </div>

                                <div className="text-end">
                                    <span className="d-flex gap-1 align-items-center justify-content-end text-nowrap">
                                        <span className="small">Tổng thanh toán:</span>
                                        <span className="fw-bold text-danger">
                                            {order.total_payment.toLocaleString("vi-VN")}đ
                                        </span>
                                    </span>

                                    <span className="text-decoration-none fw-bold text-reset small">
                                        Xem chi tiết <i className="bi bi-chevron-right"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))
            ) : (
                <p className="mt-3">Bạn chưa mua đơn hàng nào!</p>
            )}
        </div>
    );
}
