export default function FilterCPU() {
    return (
        <div className="cpu-filter">
            <div className="fw-bold my-3">CPU</div>
            <div className="form-check">
                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="i5" id="i5" />
                    <label className="form-check-label" htmlFor="i5">
                        Intel Core i5/Core 5
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="i7" id="i7" />
                    <label className="form-check-label" htmlFor="i7">
                        Intel Core i7/ Core 7
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="r5" id="r5" />
                    <label className="form-check-label" htmlFor="r5">
                        AMD Ryzen 5
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="r7" id="r7" />
                    <label className="form-check-label" htmlFor="r7">
                        AMD Ryzen 7
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="silicon" id="silicon" />
                    <label className="form-check-label" htmlFor="silicon">
                        Apple Silicon
                    </label>
                </div>
            </div>
        </div>
    );
}
