"use client";

import { toast } from "react-toastify";

export default function Password() {
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;

        const formData = new FormData(e.currentTarget);
        if (formData.get("new_password") !== formData.get("retype_password")) {
            toast.error("Mật khẩu nhập lại không khớp");
            return;
        }

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/password/update`, {
                credentials: "include",
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    oldPassword: formData.get("old_password"),
                    newPassword: formData.get("new_password"),
                }),
            });

            const resData = await response.json();
            if (resData.status === "success") {
                toast.success(resData.message);
                form.reset();
            } else {
                toast.error(resData.error ? (Object.values(resData.error)[0] as string) : resData.message);
            }
        } catch (error) {
            console.error(error);
            toast.error("Đã có lỗi xảy ra, vui lòng thử lại sau.");
        }
    };

    return (
        <div className="password mx-3 my-3">
            <h3 className="mt-3">Thay đổi mật khẩu</h3>

            <form className="mt-3" onSubmit={handleSubmit}>
                <div className="row mb-3 align-items-center">
                    <label htmlFor="old_password" className="col-sm-3 col-form-label">
                        Mật khẩu cũ
                    </label>
                    <div className="col-sm-9">
                        <input
                            type="password"
                            className="form-control"
                            id="old_password"
                            name="old_password"
                            placeholder="Nhập mật khẩu cũ"
                            required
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
                            name="new_password"
                            placeholder="Nhập mật khẩu mới"
                            required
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
                            name="retype_password"
                            placeholder="Nhập lại mật khẩu mới"
                            required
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
