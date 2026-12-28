"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";

const brandNames = [
    { id: "acer", value: "acer", label: "Acer" },
    { id: "apple", value: "apple", label: "Apple" },
    { id: "asus", value: "asus", label: "Asus" },
    { id: "dell", value: "dell", label: "Dell" },
    { id: "hp", value: "hp", label: "HP" },
    { id: "lenovo", value: "lenovo", label: "Lenovo" },
];

export default function FilterBrand() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();

    const handleSelect = (choice: string) => {
        let newSelected: string[];

        const filterArr = JSON.parse(searchParams.get("brand") ?? "[]");
        if (filterArr.includes(choice)) {
            newSelected = filterArr.filter((value: string) => value !== choice);
        } else {
            newSelected = [...filterArr, choice];
        }

        const params = new URLSearchParams(searchParams);
        params.set("brand", JSON.stringify(newSelected));
        params.delete("page"); // Đưa về trang đầu tiên khi thay đổi bộ lọc
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
        <div className="brand-filter">
            <div className="fw-bold mb-3">Hãng</div>

            <div className="row gy-2">
                {brandNames.map((item) => (
                    <div key={item.id} className="col-6 col-md-12">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                value={item.value}
                                id={item.id}
                                onChange={() => handleSelect(item.value)}
                                checked={JSON.parse(searchParams.get("brand") ?? "[]").includes(
                                    item.value,
                                )}
                            />
                            <label className="form-check-label" htmlFor={item.id}>
                                {item.label}
                            </label>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
