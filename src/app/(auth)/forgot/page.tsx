import Link from "next/link";

export default function Page() {
    return (
        <main>
            {/* Thanh điều hướng */}
            <nav aria-label="breadcrumb" className="mt-3">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <Link className="text-decoration-none" href="/">
                            Trang chủ
                        </Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        Lấy lại mật khẩu
                    </li>
                </ol>
            </nav>

            <div className="row justify-content-center">
                <div className="col-12">
                    <div className="p-4 bg-white border rounded">
                        <h4 className="text-center mb-4">
                            Bạn quên mật khẩu vào tài khoản?
                        </h4>

                        <p className="text-center">
                            Vui lòng nhập địa chỉ email đã đăng ký với chúng tôi
                            để tạo mật khẩu mới.
                            <br />
                            Chúng tôi sẽ gửi 1 email vào địa chỉ email cung cấp
                            và yêu cầu xác minh trước khi có thể tạo mật khẩu
                            mới.
                        </p>

                        {/* Form điền email lấy lại mật khẩu */}
                        <form>
                            <input
                                type="email"
                                className="form-control mx-auto"
                                style={{ maxWidth: "36rem" }}
                                placeholder="Nhập email đã đăng ký*"
                                required
                            />

                            <div className="text-center mb-3 mt-3">
                                <button
                                    type="submit"
                                    className="btn btn-danger px-4 py-2"
                                >
                                    Lấy mật khẩu
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
