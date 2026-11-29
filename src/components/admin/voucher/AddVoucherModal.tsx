export default function AddVoucherModal() {
    return (
        <div className="modal fade" id="addVoucherModal" data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                    <div className="modal-body mx-3 my-3">
                        <h3 className="modal-title mb-3">Thêm voucher mới</h3>

                        <form className="row mt-3 g-3">
                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="code" className="col-sm-3 col-form-label">
                                    Mã voucher
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="code" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="discountType" className="col-sm-3 col-form-label">
                                    Loại voucher
                                </label>
                                <div className="col-sm-9">
                                    <select className="form-select" id="discountType" aria-label="Role" defaultValue="">
                                        <option value="">Chọn loại voucher</option>
                                        <option value="0">Phần trăm</option>
                                        <option value="1">Cố định</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="discountValue" className="col-sm-3 col-form-label">
                                    Giá trị giảm
                                </label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" id="discountValue" min={0} />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="maxDiscount" className="col-sm-3 col-form-label">
                                    Giảm tối đa
                                </label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" id="maxDiscount" min={1} />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="minOrderValue" className="col-sm-3 col-form-label">
                                    Đơn tối thiểu
                                </label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" id="minOrderValue" min={0} />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="usageLimit" className="col-sm-3 col-form-label">
                                    Giới hạn lượt
                                </label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" id="usageLimit" min={1} />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="usedCount" className="col-sm-3 col-form-label">
                                    Tổng lượt
                                </label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" id="usedCount" min={0} />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="startDate" className="col-sm-3 col-form-label">
                                    Bắt đầu
                                </label>
                                <div className="col-sm-9">
                                    <input type="date" className="form-control" id="startDate" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="endDate" className="col-sm-3 col-form-label">
                                    Kết thúc
                                </label>
                                <div className="col-sm-9">
                                    <input type="date" className="form-control" id="endDate" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="isActive" className="col-sm-3 col-form-label">
                                    Hoạt động
                                </label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" id="isActive" min={0} max={1} />
                                </div>
                            </div>

                            <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                                <button type="submit" className="btn btn-warning">
                                    Thêm voucher
                                </button>
                                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                                    Hủy bỏ
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
