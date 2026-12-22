"use client";

import { Voucher } from "@/types/voucher";
import { toast } from "react-toastify";
import { useState } from "react";

type Props = {
    mode: "add" | "edit";
    voucher?: Voucher | null;
};

export default function ModifyVoucherModal({ mode, voucher }: Props) {
    const isEdit = mode === "edit";
    const modalId = isEdit ? "modifyVoucherModal" : "addVoucherModal";
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (submitting) return;

        const form = new FormData(e.currentTarget);
        const payload = {
            ...(isEdit ? { id: voucher?.id } : {}),
            code: String(form.get("code")),
            discount_type: String(form.get("discountType")),
            discount_value: Number(form.get("discountValue")),
            max_discount: form.get("maxDiscount") ? Number(form.get("maxDiscount")) : null,
            min_order_value: Number(form.get("minOrderValue") || 0),
            usage_limit: Number(form.get("usageLimit") || 1),
            used_count: Number(form.get("usedCount") || 0),
            start_date: String(form.get("startDate") ?? ""),
            end_date: String(form.get("endDate") ?? ""),
            is_active: Number(form.get("isActive") || 1),
        };

        setSubmitting(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/voucher`, {
                method: isEdit ? "PUT" : "POST",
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
            toast.error(error instanceof Error ? error.message : "Không lưu được voucher");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="modal fade" id={modalId} data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                    <div className="modal-body mx-3 my-3">
                        <h3 className="modal-title mb-3">{isEdit ? "Sửa voucher" : "Thêm voucher"}</h3>

                        <form key={voucher?.id} onSubmit={handleSubmit} className="row mt-3 g-3">
                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="code" className="col-sm-3 col-form-label">
                                    Mã voucher
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="code"
                                        name="code"
                                        defaultValue={isEdit ? (voucher?.code ?? "") : ""}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 mb-3 row align-items-center">
                                <label htmlFor="discountType" className="col-sm-3 col-form-label">
                                    Loại voucher
                                </label>
                                <div className="col-sm-9">
                                    <select
                                        className="form-select"
                                        id="discountType"
                                        name="discountType"
                                        aria-label="Loại voucher"
                                        defaultValue={isEdit ? (voucher?.discount_type ?? "") : ""}
                                        required
                                    >
                                        <option value="">Chọn loại voucher</option>
                                        <option value="percent">Phần trăm</option>
                                        <option value="fixed">Cố định</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="discountValue" className="col-sm-3 col-form-label">
                                    Giá trị giảm
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="discountValue"
                                        name="discountValue"
                                        defaultValue={isEdit ? (voucher?.discount_value ?? "") : ""}
                                        min={0}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="maxDiscount" className="col-sm-3 col-form-label">
                                    Giảm tối đa
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="maxDiscount"
                                        name="maxDiscount"
                                        defaultValue={isEdit ? (voucher?.max_discount ?? "") : ""}
                                        min={1}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="minOrderValue" className="col-sm-3 col-form-label">
                                    Đơn tối thiểu
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="minOrderValue"
                                        name="minOrderValue"
                                        defaultValue={isEdit ? (voucher?.min_order_value ?? "") : ""}
                                        min={0}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 mb-3 row align-items-center">
                                <label htmlFor="usageLimit" className="col-sm-3 col-form-label">
                                    Giới hạn lượt
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="usageLimit"
                                        name="usageLimit"
                                        defaultValue={isEdit ? (voucher?.usage_limit ?? "") : ""}
                                        min={1}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 mb-3 row align-items-center">
                                <label htmlFor="usedCount" className="col-sm-3 col-form-label">
                                    Tổng lượt
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="usedCount"
                                        name="usedCount"
                                        defaultValue={isEdit ? (voucher?.used_count ?? "") : ""}
                                        min={0}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 mb-3 row align-items-center">
                                <label htmlFor="startDate" className="col-sm-3 col-form-label">
                                    Bắt đầu
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="date"
                                        className="form-control"
                                        id="startDate"
                                        name="startDate"
                                        defaultValue={isEdit ? (voucher?.start_date?.slice(0, 10) ?? "") : ""}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="endDate" className="col-sm-3 col-form-label">
                                    Kết thúc
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="date"
                                        className="form-control"
                                        id="endDate"
                                        name="endDate"
                                        defaultValue={isEdit ? (voucher?.end_date?.slice(0, 10) ?? "") : ""}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="isActive" className="col-sm-3 col-form-label">
                                    Hoạt động
                                </label>
                                <div className="col-sm-9">
                                    <select
                                        className="form-select"
                                        id="isActive"
                                        name="isActive"
                                        aria-label="Hoạt động"
                                        defaultValue={isEdit ? (voucher?.is_active ?? 1) : 1}
                                    >
                                        <option value={1}>Có</option>
                                        <option value={0}>Không</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                                <button type="submit" className="btn btn-warning" disabled={submitting}>
                                    {isEdit ? "Sửa voucher" : "Thêm voucher"}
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
                    </div>
                </div>
            </div>
        </div>
    );
}
