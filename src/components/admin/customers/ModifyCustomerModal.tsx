"use client";

import { Customer } from "@/types/customer";
import { toast } from "react-toastify";
import { useState } from "react";

type Props = {
    mode: "add" | "edit";
    customer?: Customer | null;
};

export default function ModifyCustomerModal({ mode, customer }: Props) {
    const isEdit = mode === "edit";
    const modalId = isEdit ? "modifyCustomerModal" : "addCustomerModal";
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (submitting) return;

        const form = new FormData(e.currentTarget);
        const payload = {
            ...(isEdit ? { userId: customer?.id } : {}),
            fullName: String(form.get("fullName") ?? ""),
            phone: String(form.get("phone") ?? ""),
            address: String(form.get("address") ?? ""),
            email: String(form.get("email") ?? ""),
            password: String(form.get("password") ?? ""),
            role: String(form.get("role") || "User"),
        };

        setSubmitting(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/user`, {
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
            toast.error(error instanceof Error ? error.message : "Không lưu được khách hàng");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="modal fade" id={modalId} data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                    <div className="modal-body mx-3 my-3">
                        <h3 className="modal-title mb-3">{isEdit ? "Sửa khách hàng" : "Thêm khách hàng"}</h3>

                        <form key={customer?.id} onSubmit={handleSubmit} className="row mt-3 g-3">
                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="fullName" className="col-sm-3 col-form-label">
                                    Họ tên
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="fullName"
                                        name="fullName"
                                        defaultValue={isEdit ? (customer?.fullName ?? "") : ""}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="phone" className="col-sm-3 col-form-label">
                                    Điện thoại
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="tel"
                                        className="form-control"
                                        id="phone"
                                        name="phone"
                                        defaultValue={isEdit ? (customer?.phone ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="address" className="col-sm-3 col-form-label">
                                    Địa chỉ
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="address"
                                        name="address"
                                        defaultValue={isEdit ? (customer?.address ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="email" className="col-sm-3 col-form-label">
                                    Email
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="email"
                                        name="email"
                                        defaultValue={isEdit ? (customer?.email ?? "") : ""}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="password" className="col-sm-3 col-form-label">
                                    Mật khẩu mới
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="password"
                                        name="password"
                                        required={!isEdit}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="role" className="col-sm-3 col-form-label">
                                    Role
                                </label>
                                <div className="col-sm-9">
                                    <select
                                        className="form-select"
                                        id="role"
                                        name="role"
                                        aria-label="Role"
                                        defaultValue={isEdit ? (customer?.role ?? "") : ""}
                                        required
                                    >
                                        <option value="">Chọn role</option>
                                        <option value="Admin">Admin</option>
                                        <option value="User">User</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                                <button type="submit" className="btn btn-warning" disabled={submitting}>
                                    {isEdit ? "Sửa khách hàng" : "Thêm khách hàng"}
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
