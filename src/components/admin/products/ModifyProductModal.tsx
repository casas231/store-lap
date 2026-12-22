"use client";

import { Product } from "@/types/product";
import { toast } from "react-toastify";
import { useState } from "react";

type Props = {
    mode: "add" | "edit";
    product?: Product | null;
};

export default function ModifyProductModal({ mode, product }: Props) {
    const isEdit = mode === "edit";
    const modalId = isEdit ? "modifyProductModal" : "addProductModal";
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (submitting) return;

        const formData = new FormData(e.currentTarget);

        if (isEdit) {
            if (!product) {
                toast.error("Không tìm thấy sản phẩm để sửa.");
                return;
            }

            formData.append("id", String(product.id));
        }

        setSubmitting(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/product`, {
                method: isEdit ? "PUT" : "POST",
                credentials: "include",
                body: formData,
            });

            const result = await response.json();
            if (!response.ok) throw new Error(result.message || `Lỗi: ${response.status}`);

            window.location.reload();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Không lưu được sản phẩm");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="modal fade" id={modalId} data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                    <div className="modal-body mx-3 my-3">
                        <h3 className="modal-title mb-3">{isEdit ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h3>

                        <form key={product?.id} onSubmit={handleSubmit} className="row mt-3 g-3">
                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="sku" className="col-sm-3 col-form-label">
                                    SKU
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="sku"
                                        name="sku"
                                        defaultValue={isEdit ? (product?.sku ?? "") : ""}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="name" className="col-sm-3 col-form-label">
                                    Tên sản phẩm
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="name"
                                        name="name"
                                        defaultValue={isEdit ? (product?.name ?? "") : ""}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="cpu" className="col-sm-3 col-form-label">
                                    CPU
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="cpu"
                                        name="cpu"
                                        defaultValue={isEdit ? (product?.cpu ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="card" className="col-sm-3 col-form-label">
                                    GPU
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="card"
                                        name="card"
                                        defaultValue={isEdit ? (product?.card ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="ram" className="col-sm-3 col-form-label">
                                    RAM
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="ram"
                                        name="ram"
                                        defaultValue={isEdit ? (product?.ram ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="storage" className="col-sm-3 col-form-label">
                                    Ổ cứng
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="storage"
                                        name="storage"
                                        defaultValue={isEdit ? (product?.storage ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="screen" className="col-sm-3 col-form-label">
                                    Màn hình
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="screen"
                                        name="screen"
                                        defaultValue={isEdit ? (product?.screen ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="battery" className="col-sm-3 col-form-label">
                                    Pin
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="battery"
                                        name="battery"
                                        defaultValue={isEdit ? (product?.battery ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="weight" className="col-sm-3 col-form-label">
                                    Trọng lượng
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="weight"
                                        name="weight"
                                        defaultValue={isEdit ? (product?.weight ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="os" className="col-sm-3 col-form-label">
                                    Hệ điều hành
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="os"
                                        name="os"
                                        defaultValue={isEdit ? (product?.os ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="price" className="col-sm-3 col-form-label">
                                    Giá
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="price"
                                        name="price"
                                        min="0"
                                        defaultValue={isEdit ? (product?.price ?? "") : ""}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="stock" className="col-sm-3 col-form-label">
                                    Tồn kho
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="stock"
                                        name="stock"
                                        min="0"
                                        defaultValue={isEdit ? (product?.stock ?? "") : ""}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="original_price" className="col-sm-3 col-form-label">
                                    Giá cũ
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="original_price"
                                        name="original_price"
                                        min="0"
                                        defaultValue={isEdit ? (product?.original_price ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="category" className="col-sm-3 col-form-label">
                                    Danh mục
                                </label>
                                <div className="col-sm-9">
                                    <select
                                        className="form-select"
                                        id="category"
                                        name="category"
                                        aria-label="Danh mục"
                                        defaultValue={isEdit ? (product?.category ?? "") : ""}
                                        required
                                    >
                                        <option value="">Chọn danh mục</option>
                                        <option value="laptop,gaming">laptop,gaming</option>
                                        <option value="laptop,office">laptop,office</option>
                                        <option value="laptop,graphic">laptop,graphic</option>
                                        <option value="laptop,workstation">laptop,workstation</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="warranty" className="col-sm-3 col-form-label">
                                    Bảo hành
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="warranty"
                                        name="warranty"
                                        min="0"
                                        defaultValue={isEdit ? (product?.warranty ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="images" className="col-sm-3 col-form-label">
                                    Ảnh sản phẩm
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="file"
                                        className="form-control"
                                        id="images"
                                        name="images"
                                        accept="image/*"
                                        multiple
                                        required={!isEdit}
                                    />
                                </div>
                            </div>

                            <p className="fw-bold text-danger">
                                Chú ý: Chọn 5 ảnh; Ảnh đầu là ảnh card, 4 ảnh sau là ảnh chi tiết (nếu không cần sửa ảnh
                                thì để trống).
                            </p>

                            <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                                <button type="submit" className="btn btn-warning" disabled={submitting}>
                                    {isEdit ? "Sửa sản phẩm" : "Thêm sản phẩm"}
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
