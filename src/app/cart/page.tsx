import Link from "next/link";
import Image from "next/image";

export default function Page() {
    return (
        <main>
            <nav aria-label="breadcrumb" className="mt-3">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link href="/">Trang chủ</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Thông tin giỏ hàng</li>
                </ol>
            </nav>
            <div className="mt-3 d-flex justify-content-between align-items-center">
                <span className="fw-bold">Giỏ hàng</span>
                <button type="button" className="bg-transparent border-0 p-0 text-danger fw-bold">
                    Xóa toàn bộ giỏ hàng
                </button>
            </div>
            <div className="card mt-3">
                <div className="card-body">
                    <div className="row cart-item">
                        <div className="col-md-6">
                            <div className="d-flex align-items-center gap-3">
                                <Image src="/images/products/1/laptop.webp" alt="Cart" className="img-fluid" width={75} height={75} /> 
                                <div className="d-flex flex-column">
                                    <span className="fw-bold">MacBook Neo 13 inch A18 Pro 8GB/256GB</span>
                                    <span>
                                        <span className="fw-bold">Bảo hành: </span>
                                        <span className="text-danger">12 tháng</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-2 d-flex justify-content-center align-items-center">
                            <p className="mb-0">18.290.000đ</p>
                        </div>
                        <div className="col-md-1 d-flex justify-content-center align-items-center">
                            <div className="input-group">
                                <button className="btn btn-outline-secondary btn-sm" type="button">-</button>
                                <input style={{ maxWidth: '100px' }} type="text" className="form-control form-control-sm text-center quantity-input" value={1} />
                                <button className="btn btn-outline-secondary btn-sm" type="button">+</button>
                            </div>
                        </div>
                        <div className="col-md-2 d-flex justify-content-center align-items-center">
                            <strong>18.290.000đ</strong>
                        </div>
                        <div className="col-md-1 d-flex justify-content-center align-items-center">
                            <button type="button" className="bg-transparent border-0 p-0">
                                <i className="bi bi-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <hr></hr>
                <h6 className="text-end me-3 mb-3">
                    Tổng tiền: <span className="h5 fw-bold text-danger">18.290.000đ</span>
                </h6>
            </div>
        </main>
    )
}