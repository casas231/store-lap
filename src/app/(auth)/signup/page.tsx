"use client";

import Link from "next/link";
import { usePasswordInput } from "@/hooks/usePasswordInput";

export default function Page() {
    const { showPassword, togglePassword, inputType } = usePasswordInput();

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
                        Đăng ký tài khoản thành viên
                    </li>
                </ol>
            </nav>

            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6">
                    <div className="p-4 bg-white border rounded">
                        <h4 className="text-center mb-4">Đăng ký tài khoản</h4>

                        {/* Form đăng kí */}
                        <form>
                            <div className="mb-3">
                                <label className="form-label">
                                    Họ và tên
                                    <span className="text-danger fw-bold">
                                        *
                                    </span>
                                </label>
                                <input
                                    type="name"
                                    className="form-control"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Số điện thoại
                                    <span className="text-danger fw-bold">
                                        *
                                    </span>
                                </label>
                                <input
                                    type="phone"
                                    className="form-control"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Địa chỉ
                                    <span className="text-danger fw-bold">
                                        *
                                    </span>
                                </label>
                                <input
                                    type="address"
                                    className="form-control"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Email
                                    <span className="text-danger fw-bold">
                                        *
                                    </span>
                                </label>
                                <input
                                    type="email"
                                    className="form-control"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Mật khẩu
                                    <span className="text-danger fw-bold">
                                        *
                                    </span>
                                </label>
                                <input
                                    type={inputType}
                                    className="form-control"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Nhập lại mật khẩu
                                    <span className="text-danger fw-bold">
                                        *
                                    </span>
                                </label>
                                <input
                                    type={inputType}
                                    className="form-control"
                                    required
                                />
                            </div>

                            <div className="form-check mb-3">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="showPass"
                                    checked={showPassword}
                                    onChange={togglePassword}
                                />
                                <label
                                    className="form-check-label"
                                    htmlFor="showPass"
                                >
                                    Hiển thị mật khẩu
                                </label>
                            </div>

                            {/* Xác nhận đăng ký */}
                            <button
                                type="submit"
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
        </main>
    );
}
