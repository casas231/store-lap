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
    return (
        <div className="storage-filter">
            <div className="fw-bold my-3">Bộ nhớ RAM</div>

            <div className="row gy-2">
                {ramNames.map((item) => (
                    <div key={item.id} className="col-6 col-md-12">
                        <div className="form-check">
                            <input className="form-check-input" type="checkbox" value={item.value} id={item.id} />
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
                            <input className="form-check-input" type="checkbox" value={item.value} id={item.id} />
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
