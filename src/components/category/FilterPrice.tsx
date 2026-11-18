export default function FilterPrice() {
    return (
        <div className="price-filter">
            <b>KHOẢNG GIÁ</b>
            <div className="border-bottom my-3"></div>
            <div className="form-check">
                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="0-15" id="check1" />
                    <label className="form-check-label" htmlFor="check1">
                        Dưới 15 triệu
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="15-20" id="check2" />
                    <label className="form-check-label" htmlFor="check2">
                        15 triệu - 20 triệu
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="20-25" id="check3" />
                    <label className="form-check-label" htmlFor="check3">
                        20 triệu - 25 triệu
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="25-30" id="check4" />
                    <label className="form-check-label" htmlFor="check4">
                        25 triệu - 30 triệu
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="30-35" id="check5" />
                    <label className="form-check-label" htmlFor="check5">
                        30 triệu - 35 triệu
                    </label>
                </div>

                <div className="my-2">
                    <input className="form-check-input" type="checkbox" value="35" id="check6" />
                    <label className="form-check-label" htmlFor="check6">
                        Trên 35 triệu
                    </label>
                </div>
            </div>
        </div>
    );
}
