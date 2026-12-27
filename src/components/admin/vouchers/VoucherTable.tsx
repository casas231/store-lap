"use client";

import { useState } from "react";
import ModifyVoucherModal from "@/components/admin/vouchers/ModifyVoucherModal";
import { Voucher } from "@/types/voucher";

type Props = {
    vouchers: Voucher[];
    onDelete: (id: number) => Promise<void>;
};

export default function VoucherTable({ vouchers, onDelete }: Props) {
    const [selected, setSelected] = useState<Voucher | null>(null);

    return (
        <section className="table-responsive">
            <table className="table mt-3">
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Mã voucher</th>
                        <th scope="col">Loại voucher</th>
                        <th scope="col">Giá trị giảm</th>
                        <th scope="col">Giảm tối đa</th>
                        <th scope="col">Đơn tối thiểu</th>
                        <th scope="col">Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {vouchers.map((voucher) => (
                        <tr key={voucher.id}>
                            <th scope="row">{voucher.id}</th>
                            <td>{voucher.code}</td>
                            <td>{voucher.discount_type === "percent" ? "Phần trăm" : "Cố định"}</td>
                            <td>
                                {voucher.discount_type === "percent"
                                    ? `${voucher.discount_value}%`
                                    : `${voucher.discount_value.toLocaleString("vi-VN")}đ`}
                            </td>
                            <td>
                                {voucher.max_discount === null
                                    ? "Không giới hạn"
                                    : `${voucher.max_discount.toLocaleString("vi-VN")}đ`}
                            </td>
                            <td>{`${voucher.min_order_value.toLocaleString("vi-VN")}đ`}</td>
                            <td>
                                <button
                                    type="button"
                                    className="bg-transparent border-0 p-0 me-3 text-primary fw-bold"
                                    data-bs-toggle="modal"
                                    data-bs-target="#modifyVoucherModal"
                                    onClick={() => setSelected(voucher)}
                                >
                                    Sửa
                                </button>

                                <button
                                    type="button"
                                    className="bg-transparent border-0 p-0 text-danger fw-bold"
                                    onClick={() => {
                                        if (confirm(`Bạn có chắc chắn muốn xóa voucher ${voucher.code}?`)) {
                                            void onDelete(voucher.id);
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

            <ModifyVoucherModal mode="edit" voucher={selected} />
        </section>
    );
}
