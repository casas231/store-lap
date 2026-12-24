"use client";

import type { Review, ReviewsResponse } from "@/types/review";
import { useState } from "react";
import { useAppContext } from "@/context/appContext";
import ProductReviewModal from "@/components/products/ProductReviewModal";
import { toast } from "react-toastify";
import { useRouter } from "nextjs-toploader/app";

const LIMIT = 5;

type Props = {
    reviews: Review[];
    summary: ReviewsResponse["summary"];
    product_id: number;
    product_name: string;
    image_url?: string;
};

export default function ProductReview({ reviews, summary, product_id, product_name, image_url }: Props) {
    const [page, setPage] = useState(1);
    const { user, isAuth, loading } = useAppContext();
    const router = useRouter();

    const totalPages = Math.ceil(reviews.length / LIMIT);
    const currentPage = Math.min(page, Math.max(1, totalPages));
    const current = reviews.slice((currentPage - 1) * LIMIT, currentPage * LIMIT);

    async function handleDeleteReview(review_id: number) {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/review`, {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ review_id }),
            });

            const result: { message: string } = await response.json();
            if (!response.ok) throw new Error(result.message || `Lỗi: ${response.status}`);
            
            toast.success(result.message || "Xóa đánh giá thành công.");

            const nextTotalPages = Math.max(1, Math.ceil((reviews.length - 1) / LIMIT));
            if (page > nextTotalPages) {
                setPage(nextTotalPages);
            }
        
            router.refresh();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Không thể xóa đánh giá.");
        }
    }

    return (
        <section>
            <span className="mt-3 fw-bold">Đánh giá {product_name}</span>

            <div className="row mt-3 align-items-center">
                <div className="col-md-6 text-center">
                    <div className="d-flex align-items-center justify-content-center gap-2">
                        <i className="bi bi-star-fill text-warning fs-5" />
                        <span className="h1 fw-bold">{summary.average}</span>
                        <span className="text-muted">/5</span>
                    </div>

                    <div className="text-muted">{summary.total} đánh giá</div>
                </div>

                <div className="col-md-6">
                    {[5, 4, 3, 2, 1].map((s) => {
                        const percent = summary.breakdown.find((item) => item.star === s)?.percent ?? 0;

                        return (
                            <div key={s} className="d-flex align-items-center gap-3">
                                <div className="d-flex align-items-center gap-2">
                                    <i className="bi bi-star-fill text-warning" />
                                    <span>{s}</span>
                                </div>

                                <div
                                    className="progress flex-grow-1"
                                    role="progressbar"
                                    aria-label="Tỉ lệ theo sao"
                                    aria-valuenow={percent}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    style={{ height: "8px" }}
                                >
                                    <div className="progress-bar" style={{ width: `${percent.toFixed(1)}%` }} />
                                </div>

                                <span className="fw-bold">{percent.toFixed(1)}%</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="mt-3">
                {current.map((review, index) => (
                    <div key={review.id} className={`py-3 ${index !== current.length - 1 ? "border-bottom" : ""}`}>
                        <div className="mt-2">{review.name}</div>

                        <div className="mt-2 d-flex gap-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <i key={s} className={`bi bi-star${s <= review.rating ? "-fill" : ""} text-warning`} />
                            ))}
                        </div>

                        {review.content && <div className="mt-2">{review.content}</div>}

                        <div className="mt-2 d-flex gap-2 align-items-center">
                            <div className="text-muted">{new Date(review.created_at).toLocaleDateString("vi-VN")}</div>

                            {isAuth && user?.id === review.user_id && (
                                <button
                                    type="button"
                                    className="bg-transparent border-0 p-0 text-danger fw-bold"
                                    onClick={() => {
                                        if (confirm(`Bạn có chắc chắn muốn xóa đánh giá này?`)) {
                                            void handleDeleteReview(review.id);
                                        }
                                    }}
                                >
                                    Xóa
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {totalPages > 1 && (
                <nav className="mt-3" aria-label="Trang đánh giá">
                    <ul className="pagination justify-content-center">
                        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                            <button
                                type="button"
                                className="page-link"
                                onClick={() => setPage(currentPage - 1)}
                                aria-label="Trước"
                            >
                                <span aria-hidden="true">&laquo;</span>
                            </button>
                        </li>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                            <li key={p} className={`page-item ${currentPage === p ? "active" : ""}`}>
                                <button type="button" className="page-link" onClick={() => setPage(p)}>
                                    {p}
                                </button>
                            </li>
                        ))}

                        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                            <button
                                type="button"
                                className="page-link"
                                onClick={() => setPage(currentPage + 1)}
                                aria-label="Sau"
                            >
                                <span aria-hidden="true">&raquo;</span>
                            </button>
                        </li>
                    </ul>
                </nav>
            )}

            <div className="d-grid col-6 mx-auto mt-3">
                <button
                    type="button"
                    className="btn btn-primary"
                    disabled={!isAuth || loading}
                    data-bs-toggle="modal"
                    data-bs-target="#productReviewModal"
                >
                    Viết đánh giá
                </button>
            </div>

            <ProductReviewModal product_id={product_id} product_name={product_name} image_url={image_url} />
        </section>
    );
}
