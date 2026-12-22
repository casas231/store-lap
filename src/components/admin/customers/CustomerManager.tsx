"use client";

import type { Customer, CustomersResponse } from "@/types/customer";
import { useEffect, useState } from "react";
import CustomerTable from "./CustomerTable";
import { toast } from "react-toastify";

export default function GetCustomers() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        async function fetchCustomers() {
            setLoading(true);
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/user?page=1&limit=1000`,
                    {
                        method: "GET",
                        credentials: "include",
                        cache: "no-store",
                    },
                );

                if (!response.ok) throw new Error(`Lỗi: ${response.status}`);

                const result: CustomersResponse = await response.json();
                setCustomers(result.data);
            } catch (error) {
                console.error("Lỗi API:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchCustomers();
    }, []);

    async function handleDeleteCustomer(userId: number) {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/admin/user`, {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ userId }),
            });

            const result: { message: string } = await response.json();
            if (!response.ok) throw new Error(result.message || `Lỗi: ${response.status}`);

            setCustomers((current) => current.filter((customer) => customer.id !== userId));
            toast.success(result.message || "Xóa khách hàng thành công.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Không thể xóa khách hàng.");
        }
    }

    return (
        <div>
            {loading ? (
                <div className="mt-3">Đang tải...</div>
            ): (
                <CustomerTable customers={customers} onDelete={handleDeleteCustomer} />
            )}
        </div>
    );
}
