"use client";
import Link from "next/link";
import Image from "next/image";
import { useAppContext } from "@/context/appContext";
import { useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useEffect, useState } from "react";

export default function Header() {
    const { user, loading, cartQuantity } = useAppContext();
    const router = useRouter();
    const searchParams = useSearchParams();

    // Đồng bộ ô input với param `q` trên URL (để khi F5 hoặc back trang vẫn giữ từ khóa)
    const [keyword, setKeyword] = useState(searchParams.get("q") || "");
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    useEffect(() => {
        setKeyword(searchParams.get("q") || "");
    }, [searchParams]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = keyword.trim();
        if (!trimmed) {
            router.push("/collection/all");
            return;
        }
        router.push(`/collection/all?q=${encodeURIComponent(trimmed)}`);
    };

    return (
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
                    <form onSubmit={handleSearch} className="d-flex col-lg-6 mx-lg-auto my-2 my-lg-0" role="search">
                        <input
                            className="form-control me-2"
                            type="search"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            placeholder="Tìm kiếm sản phẩm..."
                            aria-label="Search"
                        />
                        <button className="btn btn-success text-nowrap" type="submit">
                            <i className="bi bi-search" />
                        </button>
                    </form>

                    <ul className="navbar-nav mb-2 mb-lg-0">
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
    );
}
