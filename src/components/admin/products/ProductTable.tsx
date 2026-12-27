"use client";

import { useState } from "react";
import ModifyProductModal from "@/components/admin/products/ModifyProductModal";
import { Product } from "@/types/product";

type Props = {
    products: Product[];
    onDelete: (id: number) => Promise<void>;
};

export default function ProductTable({ products, onDelete }: Props) {
    const [selected, setSelected] = useState<Product | null>(null);

    return (
        <section className="table-responsive">
            <table className="table mt-3">
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Tên sản phẩm</th>
                        <th scope="col">Giá</th>
                        <th scope="col">Tồn kho</th>
                        <th scope="col">Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product) => (
                        <tr key={product.id}>
                            <th scope="row">{product.id}</th>
                            <td>{product.name}</td>
                            <td>{(product.price ?? 0).toLocaleString("vi-VN")}đ</td>
                            <td>{product.stock}</td>
                            <td>
                                <button
                                    type="button"
                                    className="bg-transparent border-0 p-0 me-3 text-primary fw-bold"
                                    data-bs-toggle="modal"
                                    data-bs-target="#modifyProductModal"
                                    onClick={() => setSelected(product)}
                                >
                                    Sửa
                                </button>

                                <button
                                    type="button"
                                    className="bg-transparent border-0 p-0 text-danger fw-bold"
                                    onClick={() => {
                                        if (confirm(`Bạn có chắc chắn muốn xóa sản phẩm ${product.name}?`)) {
                                            void onDelete(product.id);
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

            <ModifyProductModal mode="edit" product={selected} />
        </section>
    );
}
