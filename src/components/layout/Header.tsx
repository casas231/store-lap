"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar sticky-top navbar-expand-lg bg-body-tertiary flex-column">
            <div className="container-lg">
                {/* Logo */}
                <Link className="navbar-brand me-lg-4" href="/">
                    <Image src="/logo.png" alt="PCStore" width={169} height={60} priority />
                </Link>

                {/* Nút dropdown cho responsive */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    {/* Thanh tìm kiếm */}
                    <form className="d-flex col-lg-6 mx-lg-auto my-2 my-lg-0" role="search">
                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Tìm kiếm sản phẩm..."
                            aria-label="Search"
                        />
                        <button className="btn btn-outline-success text-nowrap" type="submit">
                            Tìm kiếm
                        </button>
                    </form>

                    <ul className="navbar-nav mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" href="/contact">
                                Liên hệ
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" href="/cart">
                                Giỏ hàng
                            </Link>
                        </li>

                        <li className="nav-item">
                            {user ? (
                                <div className="dropdown">
                                    <button className="btn btn-outline-light dropdown-toggle" data-bs-toggle="dropdown">
                                        {user.name}
                                    </button>
                                    <ul className="dropdown-menu">
                                        <li><Link className="dropdown-item" href="/account">
                                            Tài khoản
                                        </Link></li>
                                        <li><button className="dropdown-item" onClick={logout}>
                                            Đăng xuất
                                        </button></li>
                                    </ul>
                                </div>
                            ) : (
                                <Link className="nav-link" href="/login">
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
                        className="btn btn-primary dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        Danh mục sản phẩm
                    </button>

                    <ul className="dropdown-menu">
                        <li>
                            <Link className="dropdown-item" href="/laptop-gaming">
                                LAPTOP GAMING
                            </Link>
                        </li>
                        <li>
                            <Link className="dropdown-item" href="/laptop-van-phong">
                                LAPTOP VĂN PHÒNG
                            </Link>
                        </li>
                        <li>
                            <Link className="dropdown-item" href="/laptop-do-hoa">
                                LAPTOP ĐỒ HỌA
                            </Link>
                        </li>
                        <li>
                            <Link className="dropdown-item" href="/laptop-mong-nhe">
                                LAPTOP MỎNG NHẸ
                            </Link>
                        </li>
                        <li>
                            <Link className="dropdown-item" href="/laptop-cu">
                                LAPTOP CŨ
                            </Link>
                        </li>
                    </ul>
                </div>

                <Link className="btn btn-outline-primary d-none d-lg-block" href="/laptop-gaming">
                    LAPTOP GAMING
                </Link>
                <Link className="btn btn-outline-primary d-none d-lg-block" href="/laptop-van-phong">
                    LAPTOP VĂN PHÒNG
                </Link>
                <Link className="btn btn-outline-primary d-none d-lg-block" href="/laptop-do-hoa">
                    LAPTOP ĐỒ HỌA
                </Link>
                <Link className="btn btn-outline-primary d-none d-lg-block" href="/laptop-mong-nhe">
                    LAPTOP MỎNG NHẸ
                </Link>
                <Link className="btn btn-outline-primary d-none d-lg-block" href="/laptop-cu">
                    LAPTOP CŨ
                </Link>
            </div>
        </nav>
    );
}
