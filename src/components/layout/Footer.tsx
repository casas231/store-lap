import Link from "next/link";

export default function Footer() {
    return (
        <footer className="container-lg d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
            <div className="col-md-4 d-flex align-items-center">
                <Link
                    href="/"
                    className="mb-3 me-2 mb-md-0 text-body-secondary text-decoration-none lh-1"
                >
                    <i
                        className="bi bi-laptop"
                        style={{ fontSize: "30px" }}
                        aria-hidden="true"
                    ></i>
                </Link>

                <span className="col-md-4 mb-0 text-body-secondary">
                    © 2026 StoreLap
                </span>
            </div>

            {/* Địa chỉ liên lạc */}
            <ul className="nav col-md-4 justify-content-end">
                <li className="nav-item">
                    <span className="col-md-4 mb-0 text-body-secondary">
                        141 Đường Chiến Thắng - Phường Thanh Liệt - TP. Hà Nội
                    </span>
                </li>

                <li className="nav-item">
                    <span className="col-md-4 mb-0 text-body-secondary">
                        SĐT: 0845230106 | Email: ct090203@actvn.edu.vn
                    </span>
                </li>
            </ul>
        </footer>
    );
}
