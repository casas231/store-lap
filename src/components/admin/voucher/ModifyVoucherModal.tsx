import { Voucher } from "@/types/voucher";

type Props = {
    mode: "add" | "edit";
    voucher?: Voucher | null;
}

export default function ModifyVoucherModal({ mode, voucher }: Props) {
    const isEdit = mode === "edit";
    const modalId = mode === "add" ? "addVoucherModal" : "modifyVoucherModal";

    return (
        <div className="modal fade" id={modalId} data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                    <div className="modal-body mx-3 my-3">
                        <h3 className="modal-title mb-3">Thêm/sửa voucher</h3>

                        <form key={voucher?.id} className="row mt-3 g-3">
                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="code" className="col-sm-3 col-form-label">
                                    Mã voucher
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="code"
                                        defaultValue={isEdit ? voucher?.code ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 mb-3 row align-items-center">
                                <label htmlFor="discountType" className="col-sm-3 col-form-label">
                                    Loại voucher
                                </label>
                                <div className="col-sm-9">
                                    <select
                                        className="form-select"
                                        id="discountType"
                                        aria-label="Role"
                                        defaultValue={isEdit ? voucher?.discount_type ?? "" : ""}
                                    >
                                        <option value="">Chọn loại voucher</option>
                                        <option value="percent">Phần trăm</option>
                                        <option value="fixed">Cố định</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="discountValue" className="col-sm-3 col-form-label">
                                    Giá trị giảm
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="discountValue"
                                        defaultValue={isEdit ? voucher?.discount_value ?? "" : ""}
                                        min={0}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="maxDiscount" className="col-sm-3 col-form-label">
                                    Giảm tối đa
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="maxDiscount"
                                        defaultValue={isEdit ? voucher?.max_discount ?? "" : ""}
                                        min={1}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="minOrderValue" className="col-sm-3 col-form-label">
                                    Đơn tối thiểu
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="minOrderValue"
                                        defaultValue={isEdit ? voucher?.min_order_value ?? "" : ""}
                                        min={0}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 mb-3 row align-items-center">
                                <label htmlFor="usageLimit" className="col-sm-3 col-form-label">
                                    Giới hạn lượt
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="usageLimit"
                                        defaultValue={isEdit ? voucher?.usage_limit ?? "" : ""}
                                        min={1}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 mb-3 row align-items-center">
                                <label htmlFor="usedCount" className="col-sm-3 col-form-label">
                                    Tổng lượt
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="usedCount"
                                        defaultValue={isEdit ? voucher?.used_count ?? "" : ""}
                                        min={0}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 mb-3 row align-items-center">
                                <label htmlFor="startDate" className="col-sm-3 col-form-label">
                                    Bắt đầu
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="date"
                                        className="form-control"
                                        id="startDate"
                                        defaultValue={isEdit ? voucher?.start_date ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="endDate" className="col-sm-3 col-form-label">
                                    Kết thúc
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="date"
                                        className="form-control"
                                        id="endDate"
                                        defaultValue={isEdit ? voucher?.end_date ?? "" : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="isActive" className="col-sm-3 col-form-label">
                                    Hoạt động
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="isActive"
                                        defaultValue={isEdit ? voucher?.is_active ?? "" : ""}
                                        min={0}
                                        max={1}
                                    />
                                </div>
                            </div>

                            <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                                <button type="submit" className="btn btn-warning">
                                    Thêm/sửa voucher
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
