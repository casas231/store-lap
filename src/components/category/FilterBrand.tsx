const brandNames = [
    { id: "acer", value: "acer", label: "Acer" },
    { id: "apple", value: "apple", label: "Apple" },
    { id: "asus", value: "asus", label: "Asus" },
    { id: "dell", value: "dell", label: "Dell" },
    { id: "hp", value: "hp", label: "HP" },
    { id: "lenovo", value: "lenovo", label: "Lenovo" },
];

export default function FilterBrand() {
    return (
        <div className="brand-filter">
            <div className="fw-bold mb-3">Hãng</div>

            <div className="row gy-2">
                {brandNames.map((item) => (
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
