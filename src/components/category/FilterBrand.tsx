export default function FilterBrand() {
    return (
        <div className="brand-filter">
            <div className="fw-bold my-3">Hãng</div>
            <div className="form-check">
                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="acer" id="acer" />
                    <label className="form-check-label" htmlFor="acer">
                        Acer
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="apple" id="apple" />
                    <label className="form-check-label" htmlFor="apple">
                        Apple
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="asus" id="asus" />
                    <label className="form-check-label" htmlFor="asus">
                        Asus
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="dell" id="dell" />
                    <label className="form-check-label" htmlFor="dell">
                        Dell
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="hp" id="hp" />
                    <label className="form-check-label" htmlFor="hp">
                        HP
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="lenovo" id="lenovo" />
                    <label className="form-check-label" htmlFor="lenovo">
                        Lenovo
                    </label>
                </div>
            </div>
        </div>
    );
}
