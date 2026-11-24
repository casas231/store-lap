export default function Profile() {
    return (
        <div className="profile mx-3 my-3">
            <h3 className="mt-3">Cập nhật thông tin cá nhân</h3>

            <form className="mt-3">
                <div className="row mb-3 align-items-center">
                    <label htmlFor="name" className="col-sm-3 col-form-label mt-3">
                        Họ tên
                    </label>
                    <div className="col-sm-9 mt-3">
                        <input type="text" className="form-control" id="name" />
                    </div>

                    <label htmlFor="email" className="col-sm-3 col-form-label mt-3">
                        Email
                    </label>
                    <div className="col-sm-9 mt-3">
                        <input type="email" className="form-control" id="email" />
                    </div>

                    <label htmlFor="address" className="col-sm-3 col-form-label mt-3">
                        Địa chỉ nhà
                    </label>
                    <div className="col-sm-9 mt-3">
                        <input type="text" className="form-control" id="address" />
                    </div>

                    <label htmlFor="city" className="col-sm-3 col-form-label mt-3">
                        Tỉnh/Thành phố
                    </label>
                    <div className="col-sm-9 mt-3">
                        <select
                            className="form-select"
                            id="city"
                            aria-label="Tỉnh/Thành phố"
                            defaultValue=""
                        >
                            <option value="">Chọn tỉnh/thành phố</option>
                            <option value="1">Hà Nội</option>
                            <option value="2">TP. Hồ Chí Minh</option>
                            <option value="3">Đà Nẵng</option>
                        </select>
                    </div>

                    <label htmlFor="ward" className="col-sm-3 col-form-label mt-3">
                        Phường/Xã
                    </label>
                    <div className="col-sm-9 mt-3">
                        <select
                            className="form-select"
                            id="ward"
                            aria-label="Phường/Xã"
                            defaultValue=""
                        >
                            <option value="">Chọn phường/xã</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                        </select>
                    </div>

                    <label htmlFor="phone" className="col-sm-3 col-form-label mt-3">
                        Số điện thoại
                    </label>
                    <div className="col-sm-9 mt-3">
                        <input type="text" className="form-control" id="phone" />
                    </div>

                    <div className="col-sm-3 mt-3"></div>
                    <div className="col-sm-9 mt-3">
                        <button type="submit" className="btn btn-danger px-4 py-2">
                            THAY ĐỔI
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
