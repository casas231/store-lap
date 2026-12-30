"use client";

import Link from "next/link";
import Image from "next/image";
import { useAppContext } from "@/context/appContext";
import { Suspense, useEffect, useState } from "react";
import SearchBox from "@/components/common/SearchBox";
import { usePathname } from "next/navigation";

export default function Header() {
    const { user, loading, cartQuantity } = useAppContext();

    // Hiện số lượng sản phẩm trong giỏ hàng khi component đã mounted (để tránh lỗi hydration mismatch)
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    useEffect(() => setOpen(false), [pathname]);

    return (
        <>
            <div className="d-none d-md-block w-100 py-2 text-white bg-success">
                <div className="container-lg d-flex align-items-center justify-content-between">
                    <span>Showroom Hà Nội | Mở cửa 8h - 18h</span>
                    <span>Hotline: 0845230106</span>
                </div>
            </div>
            
            <nav className="navbar sticky-top navbar-expand-lg bg-body-tertiary flex-column border-bottom">
                <div className="container-lg">
                    {/* Logo */}
                    <Link className="navbar-brand me-lg-4" href="/">
                        <Image
                            className="d-none d-md-block"
                            src="/logo.png"
                            alt="StoreLap"
                            width={169}
                            height={60}
                            loading="eager"
                        />

                        <Image
                            className="d-block d-md-none"
                            src="/logo.png"
                            alt="StoreLap"
                            width={141}
                            height={48}
                            loading="eager"
                        />
                    </Link>

                    {/* Nút dropdown cho responsive */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        onClick={() => setOpen((prev) => !prev)}
                        aria-controls="navbarSupportedContent"
                        aria-expanded={open}
                        aria-label={open ? "Đóng menu" : "Mở menu"}
                    >
                        <span className="navbar-toggler-icon" />
                    </button>

                    <div
                        className={`collapse navbar-collapse ${open ? "show" : ""}`}
                        id="navbarSupportedContent"
                        onSubmit={() => setOpen(false)}
                    >
                        {/* Thanh tìm kiếm */}
                        <Suspense
                            fallback={
                                <div className="d-flex col-lg-6 mx-lg-auto my-2 my-lg-0">
                                    <input
                                        className="form-control me-2"
                                        type="search"
                                        placeholder="Tìm kiếm sản phẩm..."
                                        disabled
                                    />

                                    <button className="btn btn-success text-nowrap" type="button" disabled>
                                        <i className="bi bi-search" />
                                    </button>
                                </div>
                            }
                        >
                            <SearchBox />
                        </Suspense>

                        <ul className="navbar-nav mb-2 mb-lg-0" onClick={() => setOpen(false)}>
                            <li className="nav-item">
                                <Link className="nav-link" href="/cart">
                                    <span className="position-relative me-2">
                                        <i className="bi bi-cart" />
                                        {mounted && cartQuantity > 0 && (
                                            <span
                                                className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-danger d-flex align-items-center justify-content-center p-0"
                                                style={{ width: 18, height: 18, fontSize: 11 }}
                                            >
                                                {cartQuantity}
                                                <span className="visually-hidden">Số hàng trong giỏ</span>
                                            </span>
                                        )}
                                    </span>
                                    Giỏ hàng
                                </Link>
                            </li>

                            <li className="nav-item">
                                {loading ? (
                                    <span className="nav-link">
                                        <i className="bi bi-person me-2" />
                                        Đăng nhập
                                    </span>
                                ) : user?.role === "Admin" ? (
                                    <Link className="nav-link" href="/admin">
                                        <i className="bi bi-person me-2" />
                                        {user.fullName}
                                    </Link>
                                ) : user?.role === "User" ? (
                                    <Link className="nav-link" href="/account">
                                        <i className="bi bi-person me-2" />
                                        {user.fullName}
                                    </Link>
                                ) : (
                                    <Link className="nav-link" href="/login">
                                        <i className="bi bi-person me-2" />
                                        Đăng nhập
                                    </Link>
                                )}
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Thanh dưới navbar */}
                <div className="container-lg d-flex align-items-center justify-content-between mt-3">
                    <div className="dropdown">
                        <button
                            className="btn btn-primary dropdown-toggle d-flex align-items-center gap-2"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <i className="bi bi-list" />
                            Danh mục sản phẩm
                        </button>

                        <ul className="dropdown-menu">
                            <li>
                                <Link
                                    className="dropdown-item d-flex align-items-center gap-2"
                                    href="/collection/laptop-gaming"
                                >
                                    <i className="bi bi-laptop text-primary" />
                                    LAPTOP GAMING
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="dropdown-item d-flex align-items-center gap-2"
                                    href="/collection/laptop-office"
                                >
                                    <i className="bi bi-laptop text-primary" />
                                    LAPTOP VĂN PHÒNG
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="dropdown-item d-flex align-items-center gap-2"
                                    href="/collection/laptop-graphic"
                                >
                                    <i className="bi bi-laptop text-primary" />
                                    LAPTOP ĐỒ HỌA
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="dropdown-item d-flex align-items-center gap-2"
                                    href="/collection/laptop-workstation"
                                >
                                    <i className="bi bi-laptop text-primary" />
                                    LAPTOP WORKSTATION
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <Link
                        className="text-decoration-none text-dark fw-bold d-none d-md-flex align-items-center"
                        href="/collection/laptop-gaming"
                    >
                        <i className="bi bi-laptop text-primary me-2" style={{ fontSize: "1.25rem" }} />
                        LAPTOP GAMING
                    </Link>
                    <Link
                        className="text-decoration-none text-dark fw-bold d-none d-md-flex align-items-center"
                        href="/collection/laptop-office"
                    >
                        <i className="bi bi-laptop text-primary me-2" style={{ fontSize: "1.25rem" }} />
                        LAPTOP VĂN PHÒNG
                    </Link>
                    <Link
                        className="text-decoration-none text-dark fw-bold d-none d-md-flex align-items-center"
                        href="/collection/laptop-graphic"
                    >
                        <i className="bi bi-laptop text-primary me-2" style={{ fontSize: "1.25rem" }} />
                        LAPTOP ĐỒ HỌA
                    </Link>
                    <Link
                        className="text-decoration-none text-dark fw-bold d-none d-md-flex align-items-center"
                        href="/collection/laptop-workstation"
                    >
                        <i className="bi bi-laptop text-primary me-2" style={{ fontSize: "1.25rem" }} />
                        LAPTOP WORKSTATION
                    </Link>
                </div>
            </nav>
        </>
    );
}
