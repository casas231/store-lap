"use client";
import { useState } from "react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "nextjs-toploader/app";
import { toast } from "react-toastify";
import { useAppContext } from "@/context/appContext";

const formSchema = z.object({
    email: z.string().email("Email không hợp lệ"),
    password: z.string().min(1, "Vui lòng nhập mật khẩu"),
});

const LoginForm = ({ className, ...props }: React.ComponentProps<"form">) => {
    const router = useRouter();
    const { setUser, setIsAuth } = useAppContext();

    const [showPassword, setShowPassword] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        mode: "onBlur",
        defaultValues: {
            email: "",
            password: "",
        },
    });

    async function onSubmit(values: z.TypeOf<typeof formSchema>) {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/login`, {
                credentials: "include",
                method: "POST",
                body: JSON.stringify(values),
                headers: {
                    "Content-Type": "application/json",
                },
            });
            const data = await response.json();
            console.log(data);
            if (data.status === "success") {
                setUser(data.data[0]);
                setIsAuth(true);
                router.push("/");
                toast.success("Đăng nhập thành công");
            } else {
                toast.error(
                    data.message || "Đăng nhập thất bại. Vui lòng kiểm tra thông tin đăng nhập.",
                );
            }
        } catch (error) {
            console.error(error);
            toast.error("Đã có lỗi xảy ra, vui lòng thử lại sau.");
        }
    }

    return (
        <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
                <div className="p-4 bg-white border rounded">
                    <h4 className="text-center mb-4">Đăng nhập</h4>

                    <form
                        {...props}
                        id="login-form"
                        onSubmit={form.handleSubmit(onSubmit)}
                        noValidate
                    >
                        {/* Email */}
                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <div className="mb-3">
                                    <label className="form-label">
                                        Email<span className="text-danger fw-bold">*</span>
                                    </label>
                                    <input
                                        {...field}
                                        type="email"
                                        className={`form-control ${fieldState.invalid ? "is-invalid" : ""}`}
                                    />
                                    {fieldState.invalid && (
                                        <div className="invalid-feedback d-block">
                                            {fieldState.error?.message}
                                        </div>
                                    )}
                                </div>
                            )}
                        />

                        {/* Mật khẩu */}
                        <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <div className="mb-3">
                                    <label className="form-label">
                                        Mật khẩu<span className="text-danger fw-bold">*</span>
                                    </label>
                                    <input
                                        {...field}
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="off"
                                        className={`form-control ${fieldState.invalid ? "is-invalid" : ""}`}
                                    />
                                    {fieldState.invalid && (
                                        <div className="invalid-feedback d-block">
                                            {fieldState.error?.message}
                                        </div>
                                    )}
                                </div>
                            )}
                        />

                        {/* Checkbox Hiển thị mật khẩu */}
                        <div className="form-check mb-2">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="showPass"
                                checked={showPassword}
                                onChange={(e) => setShowPassword(e.target.checked)}
                            />
                            <label className="form-check-label" htmlFor="showPass">
                                Hiển thị mật khẩu
                            </label>
                        </div>

                        {/* Nút Đăng nhập */}
                        <button
                            type="submit"
                            form="login-form"
                            className="btn btn-danger px-4 py-2 mb-3"
                        >
                            ĐĂNG NHẬP
                        </button>

                        {/* Footer Links */}
                        <div className="d-flex justify-content-between align-items-center">
                            <Link href="/signup" className="text-decoration-none text-dark">
                                ĐĂNG KÝ TÀI KHOẢN
                            </Link>
                            <Link href="/forgot" className="text-decoration-none text-dark">
                                Quên mật khẩu?
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;
