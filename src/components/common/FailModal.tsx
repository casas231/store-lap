'use client';

import { useRouter } from "next/navigation";

type Props = {
    title: string;
    message: string;
    href: string;
}

export default function FailModal({ title, message, href }: Props) {
    const router = useRouter();

    return (
        <div className="modal fade" id="failModal" data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-body text-center">
                        <i className="bi bi-exclamation-circle-fill text-danger me-2" style={{ fontSize: '3.5rem' }}></i>
                        
                        <h1 className="modal-title fs-5 mb-3" id="deleteCartModalLabel">
                            {title}
                        </h1>

                        <p>{message}</p>
                    </div>

                    <div className="modal-footer justify-content-center">
                        {/* Chuyển sang trang */}
                        <button 
                            type="button"
                            className="btn btn-danger"
                            data-bs-dismiss="modal"
                            onClick={() => router.push(href)}
                        >
                            Đóng
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}