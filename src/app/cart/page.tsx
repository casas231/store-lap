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
                                <button className="btn btn-outline-primary btn-sm" type="button">-</button>
                                <input style={{ maxWidth: '100px' }} type="text" className="form-control form-control-sm text-center quantity-input" value={1} readOnly />
                                <button className="btn btn-outline-primary btn-sm" type="button">+</button>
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

            <div className="card mt-3">
                <div className="card-body">
                    <div className="row">
                        <div className="col-md-6">
                            <h5>THÔNG TIN NGƯỜI MUA</h5>
                            <p>Để tiếp tục đặt hàng, quý khách xin vui lòng nhập thông tin bên dưới</p>
                            
                            <div className="mb-3 row align-items-center">
                                <label htmlFor="name" className="col-sm-3 col-form-label">
                                    Họ tên<span className="text-danger fw-bold">*</span>
                                </label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" id="name" />
                                </div>
                                
                                <label htmlFor="phone" className="col-sm-3 col-form-label mt-3">
                                    SĐT<span className="text-danger fw-bold">*</span>
                                </label>
                                <div className="col-sm-9 mt-3">
                                    <input type="text" className="form-control" id="phone" />
                                </div>
                                
                                <label htmlFor="email" className="col-sm-3 col-form-label mt-3">
                                    Email<span className="text-danger fw-bold">*</span>
                                </label>
                                <div className="col-sm-9 mt-3">
                                    <input type="email" className="form-control" id="email" />
                                </div>
                                
                                <label htmlFor="address" className="col-sm-3 col-form-label mt-3">
                                    Địa chỉ<span className="text-danger fw-bold">*</span>
                                </label>
                                <div className="col-sm-9 mt-3">
                                    <textarea className="form-control" id="address" rows={2}></textarea>
                                </div>

                                <label htmlFor="city" className="col-sm-3 col-form-label mt-3">
                                    Tỉnh/Thành phố<span className="text-danger fw-bold">*</span>
                                </label>
                                <div className="col-sm-9 mt-3">
                                    <select className="form-select" id="city" aria-label="Tỉnh/Thành phố" defaultValue="">
                                        <option value="">Chọn Tỉnh/Thành phố</option>
                                        <option value="1">Hà Nội</option>
                                        <option value="2">Hồ Chí Minh</option>
                                        <option value="3">Đà Nẵng</option>
                                    </select>
                                </div>

                                <label htmlFor="ward" className="col-sm-3 col-form-label mt-3">
                                    Phường/Xã<span className="text-danger fw-bold">*</span>
                                </label>
                                <div className="col-sm-9 mt-3">
                                    <select className="form-select" id="ward" aria-label="Phường/Xã" defaultValue="">
                                        <option value="">Chọn Phường/Xã</option>
                                        <option value="1">1</option>
                                        <option value="2">2</option>
                                        <option value="3">3</option>
                                    </select>
                                </div>

                                <label htmlFor="notes" className="col-sm-3 col-form-label mt-3">
                                    Ghi chú
                                </label>
                                <div className="col-sm-9 mt-3">
                                    <textarea className="form-control" id="notes" rows={3}></textarea>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <h5>TỔNG TIỀN</h5>

                            <div className="input-group mb-3 mt-3">
                                <input type="text" className="form-control" placeholder="Mã Voucher" aria-label="Mã Voucher" aria-describedby="voucher" />
                                <button className="btn btn-primary" type="button" id="voucher">
                                    <i className="bi bi-ticket-detailed me-2"></i>Áp dụng mã voucher
                                </button>
                            </div>

                            <div className="mt-3 d-flex justify-content-between align-items-center">
                                <span>Tổng cộng</span>
                                <span>18.290.000đ</span>
                            </div>

                            <div className="d-flex justify-content-between align-items-center">
                                <span>Giảm giá Voucher</span>
                                <span>0đ</span>
                            </div>

                            <div className="d-flex justify-content-between align-items-center">
                                <span className="fw-bold">Thành tiền</span>
                                <span className="h5 fw-bold text-danger">18.290.000đ</span>
                            </div>

                            <div className="d-flex justify-content-between align-items-center">
                                <span></span>
                                <span>(Giá đã bao gồm VAT)</span>
                            </div>

                            <div className="form-check mt-3">
                                <input className="form-check-input" type="checkbox" value="" id="acceptTerms" />
                                <label className="form-check-label fw-bold" htmlFor="acceptTerms">
                                    Tôi đã đọc và đồng ý với các Điều kiện giao dịch chung của website
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}