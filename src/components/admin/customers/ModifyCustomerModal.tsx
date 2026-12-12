import { Customer } from "@/types/customer";

type Props = {
    mode: "add" | "edit";
    customer?: Customer | null;
};

export default function ModifyCustomerModal({ mode, customer }: Props) {
    const isEdit = mode === "edit";
    const modalId = isEdit ? "modifyCustomerModal" : "addCustomerModal";

    return (
        <div className="modal fade" id={modalId} data-bs-backdrop="static" data-bs-keyboard="false">
            <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                    <div className="modal-body mx-3 my-3">
                        <h3 className="modal-title mb-3">Thêm/sửa khách hàng</h3>

                        <form key={customer?.id} className="row mt-3 g-3">
                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="fullName" className="col-sm-3 col-form-label">
                                    Họ tên
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="fullName"
                                        defaultValue={isEdit ? (customer?.fullName ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="phone" className="col-sm-3 col-form-label">
                                    Điện thoại
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="tel"
                                        className="form-control"
                                        id="phone"
                                        defaultValue={isEdit ? (customer?.phone ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="address" className="col-sm-3 col-form-label">
                                    Địa chỉ
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="address"
                                        defaultValue={isEdit ? (customer?.address ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row mb-3 align-items-center">
                                <label htmlFor="email" className="col-sm-3 col-form-label">
                                    Email
                                </label>
                                <div className="col-sm-9">
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="email"
                                        defaultValue={isEdit ? (customer?.email ?? "") : ""}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="password" className="col-sm-3 col-form-label">
                                    Mật khẩu mới
                                </label>
                                <div className="col-sm-9">
                                    <input type="password" className="form-control" id="password" />
                                </div>
                            </div>

                            <div className="col-12 col-md-6 row align-items-center">
                                <label htmlFor="role" className="col-sm-3 col-form-label">
                                    Role
                                </label>
                                <div className="col-sm-9">
                                    <select
                                        className="form-select"
                                        id="role"
                                        aria-label="Role"
                                        defaultValue={isEdit ? (customer?.role ?? "") : ""}
                                    >
                                        <option value="">Chọn role</option>
                                        <option value="Admin">Admin</option>
                                        <option value="User">User</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 d-flex justify-content-end gap-2 mt-3">
                                <button type="submit" className="btn btn-warning">
                                    Sửa khách hàng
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
