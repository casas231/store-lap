"use client";
import { KeyRound } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

const ResetPassword = () => {
    const { token } = useParams<{ token: string }>();

    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [password, setPassword] = useState<string>("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    };

    const handleSubmit = async () => {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/reset-password/${token}`,
                {
                    credentials: "include",
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ password }),
                },
            );

            const resData = await response.json();

            if (resData.status === "success") {
                toast.success(resData.message);
            } else {
                toast.error(
                    resData.error ? (Object.values(resData.error)[0] as string) : resData.message,
                );
            }
        } catch (error) {
            toast.error("Có lỗi xảy ra, vui lòng thử lại.");
        }
    };

    return (
        <div
            className="container py-5 my-0 mx-auto d-flex flex-column align-items-center justify-content-center"
            style={{ maxWidth: "24rem" }}
        >
            <div className="text-center d-flex flex-column align-items-center gap-1 mb-3">
                <div className="fs-5 fw-bold">Thay đổi mật khẩu</div>
                <div className="fw-medium" style={{ fontSize: "16px" }}>
                    Nhập mật khẩu mới bên dưới để thay đổi mật khẩu của bạn.
                </div>
            </div>

            <div className="w-100">
                <div className="d-flex flex-column gap-2">
                    <div className="d-flex justify-content-between align-items-center">
                        <label
                            className="fw-medium"
                            htmlFor="password"
                            style={{ fontSize: "16px" }}
                        >
                            Mật khẩu
                        </label>

                        <div className="d-flex align-items-center">
                            <input
                                id="hs-toggle-password-checkbox"
                                type="checkbox"
                                checked={showPassword}
                                onChange={(e) => setShowPassword(e.target.checked)}
                                className="form-check-input mt-0"
                            />
                            <label
                                htmlFor="hs-toggle-password-checkbox"
                                className="ms-2 text-muted"
                                style={{ fontSize: "14px" }}
                            >
                                Hiển thị mật khẩu
                            </label>
                        </div>
                    </div>

                    <div className="position-relative">
                        <input
                            className="form-control pe-5"
                            style={{ fontSize: "14px", padding: "10px 4px" }}
                            id="password"
                            name="password"
                            placeholder="Nhập mật khẩu của bạn"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={handleChange}
                        />

                        <div className="position-absolute top-50 end-0 translate-middle-y pe-3 d-flex align-items-center">
                            <KeyRound className="text-secondary" width={20} height={20} />
                        </div>
                    </div>

                    <button
                        className="btn btn-primary w-100 d-flex justify-content-center align-items-center rounded-3"
                        style={{ height: "40px", fontSize: "18px" }}
                        type="submit"
                        onClick={handleSubmit}
                    >
                        Đặt lại mật khẩu
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
