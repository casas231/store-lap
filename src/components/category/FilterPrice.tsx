"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";

const priceRanges = [
    { id: "check1", value: "0-15", label: "Dưới 15 triệu" },
    { id: "check2", value: "15-20", label: "15 triệu - 20 triệu" },
    { id: "check3", value: "20-25", label: "20 triệu - 25 triệu" },
    { id: "check4", value: "25-30", label: "25 triệu - 30 triệu" },
    { id: "check5", value: "30-35", label: "30 triệu - 35 triệu" },
    { id: "check6", value: "35", label: "Trên 35 triệu" },
];

export default function FilterPrice() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();

    const handleSelect = (choice: string) => {
        let newSelected: string[];

        const filterArr = JSON.parse(searchParams.get("priceRange") ?? "[]");
        if (filterArr.includes(choice)) {
            newSelected = filterArr.filter((value: string) => value !== choice);
        } else {
            newSelected = [...filterArr, choice];
        }

        const params = new URLSearchParams(searchParams);
        params.set("priceRange", JSON.stringify(newSelected));
        params.delete("page"); // Đưa về trang đầu tiên khi thay đổi bộ lọc
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
        <div className="price-filter">
            <div className="d-none d-md-block">
                <strong>KHOẢNG GIÁ</strong>
                <div className="border-bottom my-3"></div>
            </div>

            <div className="row gy-2">
                {priceRanges.map((item) => (
                    <div key={item.id} className="col-6 col-md-12">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                value={item.value}
                                id={item.id}
                                onChange={() => handleSelect(item.value)}
                                checked={JSON.parse(
                                    searchParams.get("priceRange") ?? "[]",
                                ).includes(item.value)}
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
