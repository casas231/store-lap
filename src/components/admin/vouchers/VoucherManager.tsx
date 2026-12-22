"use client";

import type { Voucher, VouchersResponse } from "@/types/voucher";
import { useEffect, useState } from "react";
import VoucherTable from "./VoucherTable";
import { toast } from "react-toastify";

export default function GetVouchers() {
    const [vouchers, setVouchers] = useState<Voucher[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        async function fetchVouchers() {
            setLoading(true);
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/vouchers?page=1&limit=1000`,
                    {
                        method: "GET",
                        credentials: "include",
                        cache: "no-store",
                    },
                );

                if (!response.ok) throw new Error(`Lỗi: ${response.status}`);

                const result: VouchersResponse = await response.json();
                setVouchers(result.data);
            } catch (error) {
                console.error("Lỗi API:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchVouchers();
    }, []);

    async function handleDeleteVoucher(id: number) {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/voucher`, {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id }),
            });

            const result: { message: string } = await response.json();
            if (!response.ok) throw new Error(result.message || `Lỗi: ${response.status}`);

            setVouchers((current) => current.filter((voucher) => voucher.id !== id));
            toast.success(result.message || "Xóa voucher thành công.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Không thể xóa voucher.");
        }
    }

    return (
        <div>
            {loading ? (
                <div className="mt-3">Đang tải...</div>
            ) : (
                <VoucherTable vouchers={vouchers} onDelete={handleDeleteVoucher} />
            )}
        </div>
    );
}
