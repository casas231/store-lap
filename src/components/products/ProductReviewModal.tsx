"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";

type Props = {
    product_id: number;
    product_name: string;
    image_url?: string;
};

const LABELS = ["Rất tệ", "Tệ", "Tạm ổn", "Tốt", "Rất tốt"];

export default function ProductReviewModal({ product_id, product_name, image_url }: Props) {
    const [rating, setRating] = useState(0);
    const [content, setContent] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (submitting) return;

        const form = new FormData(e.currentTarget);
        const name = String(form.get("reviewName") || "").trim();
        const phone = String(form.get("reviewPhone") || "").trim();

        setSubmitting(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/review`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ product_id, name, phone, rating, content }),
            });

            const result: { message: string } = await response.json();
            if (!response.ok) throw new Error(result.message || `Lỗi: ${response.status}`);

            window.location.reload();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Không thể gửi đánh giá.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="modal fade" id="productReviewModal" data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Đánh giá sản phẩm</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>

                    <div className="modal-body mb-3">
                        <div className="d-flex justify-content-center align-items-center p-3">
                            <Image
                                src={image_url || "/images/placeholder.webp"}
                                alt="Ảnh sản phẩm"
                                width={100}
                                height={100}
                            />
                        </div>

                        <h5 className="fw-bold text-center mt-3">{product_name}</h5>

                        <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
                            {LABELS.map((label, i) => {
                                const star = i + 1;

                                return (
                                    <button
                                        key={star}
                                        type="button"
                                        className="btn btn-link text-decoration-none d-flex flex-column align-items-center gap-1 p-0 text-nowrap"
                                        onClick={() => setRating(star)}
                                        aria-label={`Đánh giá ${star} sao`}
                                    >
                                        <i
                                            className={`bi bi-star${star <= rating ? "-fill" : ""} text-warning`}
                                            style={{ fontSize: "40px" }}
                                        />

                                        <span className={`${star === rating ? "fw-bold text-warning" : "text-muted"}`}>
                                            {label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {rating > 0 && (
                            <form className="mt-3" onSubmit={handleSubmit}>
                                <textarea
                                    className="form-control"
                                    rows={3}
                                    placeholder="Mời bạn chia sẻ thêm cảm nhận..."
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                />

                                <div className="row mt-3">
                                    <div className="col-md-6">
                                        <label htmlFor="reviewName" className="form-label">
                                            Họ tên (bắt buộc)
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="reviewName"
                                            name="reviewName"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mt-3 mt-md-0">
                                        <label htmlFor="reviewPhone" className="form-label">
                                            Số điện thoại (bắt buộc)
                                        </label>
                                        <input
                                            type="tel"
                                            className="form-control"
                                            id="reviewPhone"
                                            name="reviewPhone"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-check mt-3">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        value=""
                                        id="reviewTerms"
                                        name="reviewTerms"
                                        required
                                    />
                                    <label className="form-check-label" htmlFor="reviewTerms">
                                        Tôi đồng ý với Chính sách dữ liệu cá nhân của StoreLap
                                    </label>
                                </div>

                                <div className="d-grid mt-3">
                                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                                        Gửi đánh giá
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
