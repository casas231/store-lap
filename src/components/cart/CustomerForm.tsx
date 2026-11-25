export default function CustomerForm() {
    return (
        <div className="col-md-6 customer-info">
            <h5>THÔNG TIN NGƯỜI MUA</h5>
            <p>Để tiếp tục đặt hàng, quý khách xin vui lòng nhập thông tin bên dưới</p>

            <div className="mb-3 row align-items-center">
                <label htmlFor="fullName" className="col-sm-3 col-form-label">
                    Họ tên
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <input
                        type="text"
                        name="fullName"
                        className="form-control"
                        id="fullName"
                        required
                    />
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="phone" className="col-sm-3 col-form-label">
                    SĐT
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <input type="text" name="phone" className="form-control" id="phone" required />
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="email" className="col-sm-3 col-form-label">
                    Email
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <input type="email" name="email" className="form-control" id="email" required />
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="address" className="col-sm-3 col-form-label">
                    Địa chỉ
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <textarea
                        className="form-control"
                        name="address"
                        id="address"
                        rows={2}
                        required
                    ></textarea>
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="city" className="col-sm-3 col-form-label">
                    Tỉnh/Thành phố
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <select
                        className="form-select"
                        name="city"
                        id="city"
                        aria-label="Tỉnh/Thành phố"
                        defaultValue=""
                        required
                    >
                        <option value="">Chọn tỉnh/thành phố</option>
                        <option value="1">Hà Nội</option>
                        <option value="2">TP. Hồ Chí Minh</option>
                        <option value="3">Đà Nẵng</option>
                    </select>
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="ward" className="col-sm-3 col-form-label">
                    Phường/Xã
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <select
                        className="form-select"
                        name="ward"
                        id="ward"
                        aria-label="Phường/Xã"
                        defaultValue=""
                        required
                    >
                        <option value="">Chọn phường/xã</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                    </select>
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="notes" className="col-sm-3 col-form-label">
                    Ghi chú
                </label>
                <div className="col-sm-9">
                    <textarea className="form-control" name="notes" id="notes" rows={3}></textarea>
                </div>
            </div>
        </div>
    );
}
