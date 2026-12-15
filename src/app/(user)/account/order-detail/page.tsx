import Link from "next/link";
import Image from "next/image";
import AccountMenu from "@/components/account/AccountMenu";
import { Suspense } from "react";
import { cookies } from "next/headers";
import type { Order } from "@/types/order";

type Props = {
    searchParams: Promise<{
        "order-id"?: string;
    }>;
};

const orderStatusLabel: Record<string, string> = {
    "waiting_payment": "Chờ thanh toán",
    "pending_confirmation": "Chờ xác nhận",
    "waiting_pickup": "Chờ bàn giao",
    "in_transit": "Đang vận chuyển",
    "delivered": "Đã giao",
    "cancelled": "Đã hủy",
};

export default async function Page({ searchParams }: Props) {
    const params = await searchParams;
    const orderId = params["order-id"];
    if (!orderId) {
        return <p className="mt-3">Thiếu mã đơn hàng.</p>;
    }

    let order: Order | null = null;

    try {
        const cookieStore = await cookies();
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/order/detail/${encodeURIComponent(orderId)}`, {
            headers: { cookie: cookieStore.toString() },
            cache: "no-store",
        });

        if (!response.ok) throw new Error(`Lỗi: ${response.status}`);

        const result = await response.json();
        order = result.data;
    } catch (error) {
        console.log(error);
    }

    if (!order) {
        return <p className="mt-3">Không tìm thấy đơn hàng.</p>;
    }

    const items = order.items ?? [];

    return (
        <section>
            {/* Thanh điều hướng */}
            <nav aria-label="breadcrumb" className="mt-3">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <Link className="text-decoration-none" href="/">
                            Trang chủ
                        </Link>
                    </li>
                    <li className="breadcrumb-item">
                        <Link className="text-decoration-none" href="/account">
                            Tài khoản
                        </Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        Chi tiết đơn hàng
                    </li>
                </ol>
            </nav>

            <div className="row bg-white border rounded mt-3">
                <div className="col-md-3 border-end mt-3 mb-3">
                    <Suspense fallback={<div className="text-muted">Đang tải menu...</div>}>
                        <AccountMenu />
                    </Suspense>
                </div>

                <div className="col-md-9 px-2 py-2 px-md-3 py-md-3">
                    <div className="rounded border px-2 py-2 px-md-3 py-md-3">
                        <h5 className="fw-bold">Tổng quan</h5>

                        <div className="mt-3 d-flex flex-column flex-md-row align-items-start align-items-md-center gap-1 gap-md-0">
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

                            <i
                                className="bi bi-circle-fill opacity-25 mx-2 d-none d-md-inline"
                                style={{ fontSize: "7px" }}
                            />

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

                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="d-flex flex-column flex-md-row justify-content-between align-items-stretch align-items-md-center gap-3 mt-3"
                            >
                                <div className="d-flex align-items-center gap-2">
                                    <Image
                                        src={item.product?.images?.[0]?.url ?? "/images/placeholder.webp"}
                                        alt="Product Image"
                                        width={64}
                                        height={64}
                                    />
                                    <div>
                                        <p className="mb-1 fw-bold text-break">{item.product?.name.toUpperCase() ?? "TÊN SẢN PHẨM"}</p>
                                        <p className="mb-1 fw-bold small">
                                            {item.price.toLocaleString("vi-VN")}đ
                                        </p>
                                    </div>
                                </div>

                                <div className="text-end">
                                    <div className="d-flex gap-3 align-items-center justify-content-end">
                                        <span className="d-flex gap-1 align-items-center justify-content-end text-nowrap">
                                            <span>Số lượng:</span>
                                            <span className="fw-bold">{item.quantity}</span>
                                        </span>

                                        <Link
                                            href={`/${encodeURIComponent(item.product?.sku ?? "")}`}
                                            className="btn btn-outline-danger text-nowrap"
                                        >
                                            Mua lại
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="row g-2 g-md-3 mt-0">
                        <div className="col-md-6">
                            <div className="rounded border px-2 py-2 px-md-3 py-md-3">
                                <h5 className="fw-bold">Thông tin khách hàng</h5>

                                <ul className="list-group list-group-flush">
                                    <li className="list-group-item d-flex justify-content-between align-items-center px-0 py-2 py-md-3">
                                        <span className="text-muted">Họ và tên:</span>
                                        <span className="fw-bold">{order.receiver_name}</span>
                                    </li>
                                    <li className="list-group-item d-flex justify-content-between align-items-center px-0 py-2 py-md-3">
                                        <span className="text-muted">Số điện thoại:</span>
                                        <span className="fw-bold">{order.receiver_phone}</span>
                                    </li>
                                    <li className="list-group-item d-flex justify-content-between align-items-center px-0 py-2 py-md-3">
                                        <span className="text-muted">Địa chỉ:</span>
                                        <span className="fw-bold">{order.address}</span>
                                    </li>
                                    <li className="list-group-item d-flex justify-content-between align-items-center px-0 py-2 py-md-3">
                                        <span className="text-muted">Ghi chú:</span>
                                        <span className="fw-bold">{order.notes ?? ""}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="rounded border px-2 py-2 px-md-3 py-md-3">
                                <h5 className="fw-bold">Thông tin thanh toán</h5>

                                <div className="bg-light rounded px-2 py-3-md py-2 fw-bold">
                                    Sản phẩm
                                </div>
                                <ul className="list-group list-group-flush">
                                    <li className="list-group-item d-flex justify-content-between align-items-center px-2 py-2 py-md-3">
                                        <span className="text-muted">Số lượng sản phẩm:</span>
                                        <span className="fw-bold">{items.length}</span>
                                    </li>
                                    <li className="list-group-item d-flex justify-content-between align-items-center px-2 py-2 py-md-3">
                                        <span className="text-muted">Tổng tiền hàng:</span>
                                        <span className="fw-bold">{order.total_payment.toLocaleString('vi-VN')}đ</span>
                                    </li>
                                </ul>

                                <div className="bg-light rounded px-2 py-3-md py-2 fw-bold">
                                    Thanh toán
                                </div>
                                <ul className="list-group list-group-flush">
                                    <li className="list-group-item d-flex justify-content-between align-items-start px-2 py-2 py-md-3">
                                        <div>
                                            <span className="fw-bold">Tổng số tiền:</span>
                                            <span className="text-muted small d-block">(Đã bao gồm VAT và được làm tròn)</span>
                                        </div>
                                        <div className="fw-bold text-danger">{order.total_payment.toLocaleString("vi-VN")}đ</div>
                                    </li>
                                    {order.payment_method === "Online" ? (
                                        <li className="list-group-item d-flex justify-content-between align-items-start px-2 py-2 py-md-3">
                                            <div>
                                                <span className="fw-bold">Tổng số tiền đã thanh toán:</span>
                                                <span className="text-muted small d-block">(Đã thanh toán trước)</span>
                                            </div>
                                            <div>{order.total_payment.toLocaleString("vi-VN")}đ</div>
                                        </li>
                                    ): (
                                        <li className="list-group-item d-flex justify-content-between align-items-start px-2 py-2 py-md-3">
                                            <div>
                                                <span className="fw-bold">Tổng số tiền đã thanh toán:</span>
                                                <span className="text-muted small d-block">(Đã thanh toán trước)</span>
                                            </div>
                                            <div>0đ</div>
                                        </li>                                        
                                    )}
                                    {order.payment_method === "Online" ? (
                                        <li className="list-group-item d-flex justify-content-between align-items-start px-2 py-2 py-md-3">
                                            <div>
                                                <span className="fw-bold">Tổng số tiền còn lại:</span>
                                                <span className="text-muted small d-block">(Cần phải thanh toán thêm)</span>
                                            </div>
                                            <div className="fw-bold text-danger">0đ</div>
                                        </li>
                                    ): (
                                        <li className="list-group-item d-flex justify-content-between align-items-start px-2 py-2 py-md-3">
                                            <div>
                                                <span className="fw-bold">Tổng số tiền còn lại:</span>
                                                <span className="text-muted small d-block">(Cần phải thanh toán thêm)</span>
                                            </div>
                                            <div className="fw-bold text-danger">{order.total_payment.toLocaleString("vi-VN")}đ</div>
                                        </li>                                        
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
