"use client";
import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const FAKE = [42, 55, 48, 63, 71, 58, 80, 95, 87, 102];

export default function VisitorChart() {
    const [data, setData] = useState<{ date: string; users: number }[]>([]);

    useEffect(() => {
        setData(
            FAKE.map((users, i) => {
                const d = new Date();
                d.setDate(d.getDate() - (FAKE.length - 1 - i));
                return {
                    date: d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" }),
                    users,
                };
            }),
        );
    }, []);

    return (
        <div className="card mt-3">
            <div className="card-body">
                <div className="mb-3 fw-bold">
                    Lượng khách truy cập 10 ngày gần nhất
                </div>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="users" name="Khách" stroke="#0d6efd" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
