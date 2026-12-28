"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";

const cpuNames = [
    { id: "i5", value: "i5", label: "Intel Core i5/Core 5" },
    { id: "i7", value: "i7", label: "Intel Core i7/Core 7" },
    { id: "r5", value: "r5", label: "AMD Ryzen 5" },
    { id: "r7", value: "r7", label: "AMD Ryzen 7" },
    { id: "silicon", value: "silicon", label: "Apple Silicon" },
];

export default function FilterCPU() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();

    const handleSelect = (choice: string) => {
        let newSelected: string[];

        const filterArr = JSON.parse(searchParams.get("cpu") ?? "[]");
        if (filterArr.includes(choice)) {
            newSelected = filterArr.filter((value: string) => value !== choice);
        } else {
            newSelected = [...filterArr, choice];
        }

        const params = new URLSearchParams(searchParams);
        params.set("cpu", JSON.stringify(newSelected));
        params.delete("page"); // Đưa về trang đầu tiên khi thay đổi bộ lọc
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
        <div className="cpu-filter">
            <div className="fw-bold my-3">CPU</div>

            <div className="row gy-2">
                {cpuNames.map((item) => (
                    <div key={item.id} className="col-6 col-md-12">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                value={item.value}
                                id={item.id}
                                onChange={() => handleSelect(item.value)}
                                checked={JSON.parse(searchParams.get("cpu") ?? "[]").includes(item.value)}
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
