"use client";
import Link from "next/link";
import { toast } from "react-toastify";

export default function Page() {
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/forgot-password`, {
                credentials: "include",
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: formData.get("email") }),
            });

            const resData = await response.json();
            if (resData.status == "success") {
                toast.success("Chúng tôi đã gửi email reset mật khẩu cho bạn!");
            } else {
                toast.error(`${resData.error ? Object.values(resData.error)[0] : resData.message}`);
            }
        } catch (error) {
            console.error(error);
            toast.error("Đã có lỗi xảy ra, vui lòng thử lại sau.");
        }
    };

    return (
        <section>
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
                        <h4 className="text-center mb-4">Bạn quên mật khẩu vào tài khoản?</h4>

                        <p className="text-center">
                            Vui lòng nhập địa chỉ email đã đăng ký với chúng tôi để tạo mật khẩu mới.
                            <br />
                            Chúng tôi sẽ gửi 1 email vào địa chỉ email cung cấp và yêu cầu xác minh trước khi có thể tạo
                            mật khẩu mới.
                        </p>

                        {/* Form điền email lấy lại mật khẩu */}
                        <form onSubmit={handleSubmit}>
                            <input
                                type="email"
                                name="email"
                                className="form-control mx-auto"
                                style={{ maxWidth: "36rem" }}
                                placeholder="Nhập email đã đăng ký*"
                                required
                            />

                            <div className="text-center mb-3 mt-3">
                                <button type="submit" className="btn btn-danger px-4 py-2">
                                    Lấy mật khẩu
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
