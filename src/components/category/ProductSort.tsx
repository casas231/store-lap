"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";

const ProductSort = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();
    
    const handleSortProduct = (orderBy: string, order: string) => {
        if (searchParams.get("orderBy") !== orderBy || searchParams.get("order") !== order) {
            const params = new URLSearchParams(searchParams);
            params.set("orderBy", orderBy);
            params.set("order", order);
            params.delete("page"); // Đưa về trang đầu tiên khi thay đổi bộ lọc
            router.push(`${pathname}?${params.toString()}`);
        } else {
            const params = new URLSearchParams(searchParams);
            params.delete("orderBy");
            params.delete("order");
            params.delete("page"); // Đưa về trang đầu tiên khi thay đổi bộ lọc
            router.push(`${pathname}?${params.toString()}`);
        }
    };

    const currentValue = `${searchParams.get("orderBy") || "default"}_${searchParams.get("order") || "1"}`;

    return (
        <select
            className="form-select w-auto"
            aria-label="Sắp xếp theo"
            value={currentValue}
            onChange={(e) => {
                const [orderBy, order] = e.target.value.split("_");
                handleSortProduct(orderBy, order);
            }}
        >
            <option value="default_1">Sắp xếp theo</option>
            <option value="price_1">Giá tăng dần</option>
            <option value="price_-1">Giá giảm dần</option>
            <option value="name_1">Tên A-Z</option>
        </select>
    );
};

export default ProductSort;
