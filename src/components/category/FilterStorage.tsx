"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const ramNames = [
    { id: "8gb", value: "8gb", label: "8 GB" },
    { id: "16gb", value: "16gb", label: "16 GB" },
    { id: "32gb", value: "32gb", label: "32 GB" },
];

const ssdNames = [
    { id: "128gb", value: "128gb", label: "128 GB" },
    { id: "256gb", value: "256gb", label: "256 GB" },
    { id: "512gb", value: "512gb", label: "512 GB" },
    { id: "1tb", value: "1tb", label: "1 TB" },
];

export default function FilterStorage() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();

    const handleSelectRam = (choice: string) => {
        let newSelected: string[];

        const filterArr = JSON.parse(searchParams.get("ram") ?? "[]");
        if (filterArr.includes(choice)) {
            newSelected = filterArr.filter((value: string) => value !== choice);
        } else {
            newSelected = [...filterArr, choice];
        }

        const params = new URLSearchParams(searchParams);
        params.set("ram", JSON.stringify(newSelected));
        router.push(`${pathname}?${params.toString()}`);
    };

    const handleSelectSsd = (choice: string) => {
        let newSelected: string[];

        const filterArr = JSON.parse(searchParams.get("storage") ?? "[]");
        if (filterArr.includes(choice)) {
            newSelected = filterArr.filter((value: string) => value !== choice);
        } else {
            newSelected = [...filterArr, choice];
        }

        const params = new URLSearchParams(searchParams);
        params.set("storage", JSON.stringify(newSelected));
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
        <div className="storage-filter">
            <div className="fw-bold my-3">Bộ nhớ RAM</div>

            <div className="row gy-2">
                {ramNames.map((item) => (
                    <div key={item.id} className="col-6 col-md-12">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                value={item.value}
                                id={item.id}
                                onChange={() => handleSelectRam(item.value)}
                                checked={JSON.parse(searchParams.get("ram") ?? "[]").includes(item.value)}
                            />
                            <label className="form-check-label" htmlFor={item.id}>
                                {item.label}
                            </label>
                        </div>
                    </div>
                ))}
            </div>

            <div className="fw-bold my-3">Dung lượng SSD</div>

            <div className="row gy-2">
                {ssdNames.map((item) => (
                    <div key={item.id} className="col-6 col-md-12">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                value={item.value}
                                id={item.id}
                                onChange={() => handleSelectSsd(item.value)}
                                checked={JSON.parse(searchParams.get("storage") ?? "[]").includes(item.value)}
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
