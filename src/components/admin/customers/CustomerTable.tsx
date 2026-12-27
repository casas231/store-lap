"use client";

import { useState } from "react";
import ModifyCustomerModal from "@/components/admin/customers/ModifyCustomerModal";
import { Customer } from "@/types/customer";

type Props = {
    customers: Customer[];
    onDelete: (userId: number) => Promise<void>;
};

export default function CustomerTable({ customers, onDelete }: Props) {
    const [selected, setSelected] = useState<Customer | null>(null);

    return (
        <section className="table-responsive">
            <table className="table mt-3">
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Họ tên</th>
                        <th scope="col">Điện thoại</th>
                        <th scope="col">Email</th>
                        <th scope="col">Role</th>
                        <th scope="col">Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer.id}>
                            <th scope="row">{customer.id}</th>
                            <td>{customer.fullName}</td>
                            <td>{customer.phone}</td>
                            <td>{customer.email}</td>
                            <td>{customer.role}</td>
                            <td>
                                <button
                                    type="button"
                                    className="bg-transparent border-0 p-0 me-3 text-primary fw-bold"
                                    data-bs-toggle="modal"
                                    data-bs-target="#modifyCustomerModal"
                                    onClick={() => setSelected(customer)}
                                >
                                    Sửa
                                </button>

                                <button
                                    type="button"
                                    className="bg-transparent border-0 p-0 text-danger fw-bold"
                                    onClick={() => {
                                        if (confirm(`Bạn có chắc chắn muốn xóa khách hàng ${customer.fullName}?`)) {
                                            void onDelete(customer.id);
                                        }
                                    }}
                                >
                                    Xóa
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <ModifyCustomerModal mode="edit" customer={selected} />
        </section>
    );
}
