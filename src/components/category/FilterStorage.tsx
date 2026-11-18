export default function FilterStorage() {
    return (
        <div className="storage-filter">
            <div className="fw-bold my-3">Bộ nhớ RAM</div>
            <div className="form-check">
                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="8gb" id="8gb" />
                    <label className="form-check-label" htmlFor="8gb">
                        8 GB
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="16gb" id="16gb" />
                    <label className="form-check-label" htmlFor="16gb">
                        16 GB
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="32gb" id="32gb" />
                    <label className="form-check-label" htmlFor="32gb">
                        32 GB
                    </label>
                </div>
            </div>

            <div className="fw-bold my-3">Dung lượng SSD</div>
            <div className="form-check">
                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="128gb" id="128gb" />
                    <label className="form-check-label" htmlFor="128gb">
                        128 GB
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="256gb" id="256gb" />
                    <label className="form-check-label" htmlFor="256gb">
                        256 GB
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="512gb" id="512gb" />
                    <label className="form-check-label" htmlFor="512gb">
                        512 GB
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="1tb" id="1tb" />
                    <label className="form-check-label" htmlFor="1tb">
                        1 TB
                    </label>
                </div>
            </div>
        </div>
    );
}
