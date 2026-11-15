export default function Password() {
    return (
        <div className="password mx-3 my-3">
            <h3 className="mt-3">Thay đổi mật khẩu</h3>

            <form className="mt-3">
                <div className="row mb-3 align-items-center">
                    <label htmlFor="old_password" className="col-sm-3 col-form-label mt-3">
                        Mật khẩu cũ
                    </label>
                    <div className="col-sm-9 mt-3">
                        <input
                            type="password"
                            className="form-control"
                            id="old_password"
                            placeholder="Nhập mật khẩu cũ"
                        />
                    </div>

                    <label htmlFor="new_password" className="col-sm-3 col-form-label mt-3">
                        Mật khẩu mới
                    </label>
                    <div className="col-sm-9 mt-3">
                        <input
                            type="password"
                            className="form-control"
                            id="new_password"
                            placeholder="Nhập mật khẩu mới"
                        />
                    </div>

                    <label htmlFor="retype_password" className="col-sm-3 col-form-label mt-3">
                        Nhập lại
                    </label>
                    <div className="col-sm-9 mt-3">
                        <input
                            type="password"
                            className="form-control"
                            id="retype_password"
                            placeholder="Nhập lại mật khẩu mới"
                        />
                    </div>

                    <div className="col-sm-3 mt-3"></div>
                    <div className="col-sm-9 mt-3">
                        <button type="submit" className="btn btn-danger px-4 py-2">
                            CẬP NHẬT
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
