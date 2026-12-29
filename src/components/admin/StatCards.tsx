"use client";

import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_ENDPOINT;

async function getJSON(path: string) {
    const res = await fetch(`${API}${path}`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
    });
    if (!res.ok) throw new Error(`${path}: ${res.status}`);
    return res.json();
}

export default function StatCards() {
    const [stats, setStats] = useState<{ orders: number, users: number, products: number } | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        Promise.all([
            getJSON("/api/admin/orders/all"),
            getJSON("/api/admin/user"),
            getJSON("/api/product/filter/all?limit=1"),
        ])
            .then(([o, u, p]) => 
                setStats({
                    orders: o.data.length,
                    users: u.data.length,
                    products: p.total,
                })
            )
            .catch(() => setError(true));
    }, []);

    if (error) return <div className="alert alert-danger mt-3">Không thể tải thống kê.</div>;

    const cards = [
        { title: "Số đơn hàng", value: stats?.orders, icon: "bi bi-file-earmark-text" },
        { title: "Số khách hàng", value: stats?.users, icon: "bi bi-people" },
        { title: "Số sản phẩm", value: stats?.products, icon: "bi bi-cart" },
    ];

    return (
        <div className="row mt-3">
            {cards.map((c) => (
                <div key={c.title} className="col-md-4 mb-3">
                    <div className="card h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center gap-2">
                                <h5 className="card-title mb-0">{c.title}</h5>
                                <i className={`${c.icon} fs-4`} />
                            </div>
                            <div className="fs-2 fw-bold text-center py-5">{c.value ?? "..."}</div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}