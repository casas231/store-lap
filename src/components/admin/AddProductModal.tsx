export default function AddProductModal() {
    return (
        <div className="modal fade" id="addProductModal" data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                    <div className="modal-body mx-3 my-3">
                        <h3 className="modal-title mb-3">Thêm sản phẩm mới</h3>

                        <form className="row mt-3 g-3">
                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="sku" className="col-sm-3 col-form-label">
                                    SKU
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="sku" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="name" className="col-sm-3 col-form-label">
                                    Tên sản phẩm
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="name" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="cpu" className="col-sm-3 col-form-label">
                                    CPU
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="cpu" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="card" className="col-sm-3 col-form-label">
                                    GPU
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="card" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="ram" className="col-sm-3 col-form-label">
                                    RAM
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="ram" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="storage" className="col-sm-3 col-form-label">
                                    Ổ cứng
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="storage" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="screen" className="col-sm-3 col-form-label">
                                    Màn hình
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="screen" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="battery" className="col-sm-3 col-form-label">
                                    Pin
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="battery" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="os" className="col-sm-3 col-form-label">
                                    Hệ điều hành
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="os" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="price" className="col-sm-3 col-form-label">
                                    Giá
                                </label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" id="price" min="0" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="stock" className="col-sm-3 col-form-label">
                                    Tồn kho
                                </label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" id="stock" min="0" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="originalPrice" className="col-sm-3 col-form-label">
                                    Giá cũ
                                </label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" id="originalPrice" min="0" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="category" className="col-sm-3 col-form-label">
                                    Danh mục
                                </label>
                                <div className="col-sm-9">
                                    <select className="form-select" id="category" aria-label="Danh mục" defaultValue="">
                                        <option value="">Chọn danh mục</option>
                                        <option value="laptop,gaming">laptop,gaming</option>
                                        <option value="laptop,office">laptop,office</option>
                                        <option value="laptop,graphic">laptop,graphic</option>
                                        <option value="laptop,workstation">laptop,workstation</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="warranty" className="col-sm-3 col-form-label">
                                    Bảo hành
                                </label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" id="warranty" min="0" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="image" className="col-sm-3 form-label">
                                    Ảnh sản phẩm
                                </label>
                                <div className="col-sm-9">
                                    <input type="file" className="form-control" id="image" multiple />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 align-items-center">
                                <p className="fw-bold text-danger">Chú ý: Chọn 5 ảnh; Ảnh đầu là ảnh card, 4 ảnh sau là ảnh chi tiết</p>
                            </div>

                            <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                                <button type="submit" className="btn btn-warning">
                                    Thêm sản phẩm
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
