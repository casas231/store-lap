export default function Password() {
    return (
        <div className="password mx-3 my-3">
            <h3 className="mt-3">Thay đổi mật khẩu</h3>

            <form className="mt-3">
                <div className="row mb-3 align-items-center">
                    <label htmlFor="old_password" className="col-sm-3 col-form-label">
                        Mật khẩu cũ
                    </label>
                    <div className="col-sm-9">
                        <input
                            type="password"
                            className="form-control"
                            id="old_password"
                            placeholder="Nhập mật khẩu cũ"
                        />
                    </div>
                </div>

                <div className="row mb-3 align-items-center">
                    <label htmlFor="new_password" className="col-sm-3 col-form-label">
                        Mật khẩu mới
                    </label>
                    <div className="col-sm-9">
                        <input
                            type="password"
                            className="form-control"
                            id="new_password"
                            placeholder="Nhập mật khẩu mới"
                        />
                    </div>
                </div>

                <div className="row mb-3 align-items-center">
                    <label htmlFor="retype_password" className="col-sm-3 col-form-label">
                        Nhập lại
                    </label>
                    <div className="col-sm-9">
                        <input
                            type="password"
                            className="form-control"
                            id="retype_password"
                            placeholder="Nhập lại mật khẩu mới"
                        />
                    </div>
                </div>

                <div className="row mb-3 align-items-center">
                    <div className="col-sm-3"></div>
                    <div className="col-sm-9">
                        <button type="submit" className="btn btn-danger px-4 py-2">
                            CẬP NHẬT
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
