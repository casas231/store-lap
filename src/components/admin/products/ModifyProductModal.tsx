import { Product } from "@/types/product";

type Props = {
    mode: "add" | "edit";
    product?: Product | null;
}

export default function ModifyProductModal({ mode, product }: Props) {
    const isEdit = mode === "edit";
    const modalId = mode === "add" ? "addProductModal" : "modifyProductModal";

    return (
        <div className="modal fade" id={modalId} data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                    <div className="modal-body mx-3 my-3">
                        <h3 className="modal-title mb-3">Thêm/sửa sản phẩm</h3>

                        <form key={product?.id} className="row mt-3 g-3">
                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-sku" className="col-sm-3 col-form-label">
                                    SKU
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-sku"
                                        defaultValue={isEdit ? product?.sku ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-name" className="col-sm-3 col-form-label">
                                    Tên sản phẩm
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-name"
                                        defaultValue={isEdit ? product?.name ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-cpu" className="col-sm-3 col-form-label">
                                    CPU
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-cpu"
                                        defaultValue={isEdit ? product?.cpu ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-card" className="col-sm-3 col-form-label">
                                    GPU
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-card"
                                        defaultValue={isEdit ? product?.card ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-ram" className="col-sm-3 col-form-label">
                                    RAM
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-ram"
                                        defaultValue={isEdit ? product?.ram ?? "" :  ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-storage" className="col-sm-3 col-form-label">
                                    Ổ cứng
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-storage"
                                        defaultValue={isEdit ? product?.storage ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-screen" className="col-sm-3 col-form-label">
                                    Màn hình
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-screen"
                                        defaultValue={isEdit ? product?.screen ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-battery" className="col-sm-3 col-form-label">
                                    Pin
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-battery"
                                        defaultValue={isEdit ? product?.battery ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-os" className="col-sm-3 col-form-label">
                                    Hệ điều hành
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="modify-os"
                                        defaultValue={isEdit ? product?.os ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-price" className="col-sm-3 col-form-label">
                                    Giá
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="modify-price"
                                        min="0"
                                        defaultValue={isEdit ? product?.price ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-stock" className="col-sm-3 col-form-label">
                                    Tồn kho
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="modify-stock"
                                        min="0"
                                        defaultValue={isEdit ? product?.stock ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-originalPrice" className="col-sm-3 col-form-label">
                                    Giá cũ
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="modify-originalPrice"
                                        min="0"
                                        defaultValue={isEdit ? product?.original_price ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-category" className="col-sm-3 col-form-label">
                                    Danh mục
                                </label>
                                <div className="col-sm-9">
                                    <select
                                        className="form-select"
                                        id="modify-category"
                                        aria-label="Danh mục"
                                        defaultValue={isEdit ? product?.category ?? "" : ""}
                                    >
                                        <option value="">Chọn danh mục</option>
                                        <option value="laptop,gaming">laptop,gaming</option>
                                        <option value="laptop,office">laptop,office</option>
                                        <option value="laptop,graphic">laptop,graphic</option>
                                        <option value="laptop,workstation">laptop,workstation</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="modify-warranty" className="col-sm-3 col-form-label">
                                    Bảo hành
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="modify-warranty"
                                        min="0"
                                        defaultValue={isEdit ? product?.warranty ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="modify-image" className="col-sm-3 form-label">
                                    Ảnh sản phẩm
                                </label>
                                <div className="col-sm-9">
                                    <input type="file" className="form-control" id="modify-image" multiple />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 align-items-center">
                                <p className="fw-bold text-danger">
                                    Chú ý: Chọn 5 ảnh; Ảnh đầu là ảnh card, 4 ảnh sau là ảnh chi tiết
                                </p>
                            </div>

                            <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                                <button type="submit" className="btn btn-warning">
                                    Thêm/sửa sản phẩm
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
