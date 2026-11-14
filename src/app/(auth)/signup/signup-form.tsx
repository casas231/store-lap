"use client";
import { useState } from "react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";
import { toast } from "react-toastify";

const formSchema = z
    .object({
        fullName: z.string().min(1, "Vui lòng nhập họ và tên"),
        phone: z.string().min(1, "Vui lòng nhập số điện thoại"),
        address: z.string().min(1, "Vui lòng nhập địa chỉ"),
        email: z.string().email("Email không hợp lệ"),
        password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
        confirmPassword: z.string(),
    })
    .strict()
    .superRefine(({ confirmPassword, password }, ctx) => {
        if (confirmPassword !== password) {
            ctx.addIssue({
                code: "custom",
                message: "Mật khẩu không khớp",
                path: ["confirmPassword"],
            });
        }
    });

const SignupForm = ({ className, ...props }: React.ComponentProps<"form">) => {
    const [showPassword, setShowPassword] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        mode: "onBlur",
        defaultValues: {
            fullName: "",
            phone: "",
            address: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    async function onSubmit(values: z.TypeOf<typeof formSchema>) {
        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/register`,
                {
                    credentials: "include",
                    method: "POST",
                    body: JSON.stringify(values),
                    headers: {
                        "Content-Type": "application/json",
                    },
                },
            );
            const data = await response.json();
            console.log(data);
            if (data.status === "success") {
                toast.success("Đăng ký thành công, kiểm tra email để xác nhận");
            } else {
                toast.error(
                    data.error ? Object.values(data.error)[0] : data.message,
                );
            }
        } catch (err) {
            console.error(err);
            toast.error("Đã có lỗi xảy ra, vui lòng thử lại sau.");
        }
    }

    return (
        <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
                <div className="p-4 bg-white border rounded">
                    <h4 className="text-center mb-4">Đăng ký tài khoản</h4>
                    <form
                        {...props}
                        id="register-form"
                        onSubmit={form.handleSubmit(onSubmit)}
                        noValidate
                    >
                        {/* Họ và tên */}
                        <Controller
                            name="fullName"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <div
                                    className="mb-3"
                                    data-invalid={fieldState.invalid}
                                >
                                    <label className="form-label">
                                        Họ và tên
                                        <span className="text-danger fw-bold">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        {...field}
                                        className={`form-control ${fieldState.invalid ? "is-invalid" : ""}`}
                                        aria-invalid={fieldState.invalid}
                                        type="text"
                                        required
                                    />
                                    {fieldState.invalid && (
                                        <div className="invalid-feedback">
                                            {fieldState.error?.message}
                                        </div>
                                    )}
                                </div>
                            )}
                        />

                        {/* Số điện thoại */}
                        <Controller
                            name="phone"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <div
                                    className="mb-3"
                                    data-invalid={fieldState.invalid}
                                >
                                    <label className="form-label">
                                        Số điện thoại
                                        <span className="text-danger fw-bold">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        {...field}
                                        className={`form-control ${fieldState.invalid ? "is-invalid" : ""}`}
                                        aria-invalid={fieldState.invalid}
                                        type="text"
                                        required
                                    />
                                    {fieldState.invalid && (
                                        <div className="invalid-feedback">
                                            {fieldState.error?.message}
                                        </div>
                                    )}
                                </div>
                            )}
                        />

                        {/* Địa chỉ */}
                        <Controller
                            name="address"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <div
                                    className="mb-3"
                                    data-invalid={fieldState.invalid}
                                >
                                    <label className="form-label">
                                        Địa chỉ
                                        <span className="text-danger fw-bold">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        {...field}
                                        className={`form-control ${fieldState.invalid ? "is-invalid" : ""}`}
                                        aria-invalid={fieldState.invalid}
                                        type="text"
                                        required
                                    />
                                    {fieldState.invalid && (
                                        <div className="invalid-feedback">
                                            {fieldState.error?.message}
                                        </div>
                                    )}
                                </div>
                            )}
                        />

                        {/* Email */}
                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <div
                                    className="mb-3"
                                    data-invalid={fieldState.invalid}
                                >
                                    <label className="form-label">
                                        Email
                                        <span className="text-danger fw-bold">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        {...field}
                                        className={`form-control ${fieldState.invalid ? "is-invalid" : ""}`}
                                        aria-invalid={fieldState.invalid}
                                        type="email"
                                        required
                                    />
                                    {fieldState.invalid && (
                                        <div className="invalid-feedback">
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
                                <div
                                    className="mb-3"
                                    data-invalid={fieldState.invalid}
                                >
                                    <label className="form-label">
                                        Mật khẩu
                                        <span className="text-danger fw-bold">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        {...field}
                                        className={`form-control ${fieldState.invalid ? "is-invalid" : ""}`}
                                        aria-invalid={fieldState.invalid}
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        autoComplete="off"
                                        required
                                    />
                                    {fieldState.invalid && (
                                        <div className="invalid-feedback">
                                            {fieldState.error?.message}
                                        </div>
                                    )}
                                </div>
                            )}
                        />

                        {/* Nhập lại mật khẩu */}
                        <Controller
                            name="confirmPassword"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <div
                                    className="mb-3"
                                    data-invalid={fieldState.invalid}
                                >
                                    <label className="form-label">
                                        Nhập lại mật khẩu
                                        <span className="text-danger fw-bold">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        {...field}
                                        className={`form-control ${fieldState.invalid ? "is-invalid" : ""}`}
                                        aria-invalid={fieldState.invalid}
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        autoComplete="off"
                                        required
                                    />
                                    {fieldState.invalid && (
                                        <div className="invalid-feedback">
                                            {fieldState.error?.message}
                                        </div>
                                    )}
                                </div>
                            )}
                        />

                        <div className="form-check mb-3">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="showPass"
                                checked={showPassword}
                                onChange={(e) =>
                                    setShowPassword(e.target.checked)
                                }
                            />
                            <label
                                className="form-check-label"
                                htmlFor="showPass"
                            >
                                Hiển thị mật khẩu
                            </label>
                        </div>

                        <button
                            type="submit"
                            form="register-form"
                            className="btn btn-danger px-4 py-2 mb-3"
                        >
                            ĐĂNG KÝ
                        </button>

                        <div className="d-flex justify-content-between align-items-center">
                            <Link
                                href="/login"
                                className="text-decoration-none text-dark"
                            >
                                BẠN ĐÃ CÓ SẴN TÀI KHOẢN
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SignupForm;
