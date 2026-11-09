'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Page() {
    const [mainImage, setMainImage] = useState('/images/products/pc.jpg');

    const thumbnails = [
        '/images/products/pc.jpg',
        '/images/products/pc1.jpg',
        '/images/products/pc2.jpg',
        '/images/products/pc3.jpg',
    ];

    return (
        <div>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.7.2/font/bootstrap-icons.css" />
            <div className="container-lg">
                <nav aria-label="breadcrumb" className="mt-3">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link href="/">Trang chủ</Link></li>
                        <li className="breadcrumb-item"><Link href="/laptop-gaming">LAPTOP GAMING</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">PC CHƠI GAME HIỆU SUẤT CAO RTX 3060 12GB - i5 12400F</li>
                    </ol>
                </nav>

                <div className="row mt-3">
                    <div className="col-md-6 mb-4">
                        <img src={mainImage} alt="PC" className="img-fluid rounded mb-3 product-image" id="mainImage" />
                        <div className="d-flex justify-content-between gap-2">
                            {thumbnails.map((src, index) => (
                                <img
                                    key={index}
                                    src={src}
                                    alt={`Thumbnail ${index + 1}`}
                                    className={`thumbnail rounded cursor-pointer ${mainImage === src ? 'active border border-primary' : ''}`}
                                    style={{ cursor: 'pointer', maxWidth: '22%' }}
                                    onClick={() => setMainImage(src)}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="col-md-6">
                        <h5 className="mb-3">PC CHƠI GAME HIỆU SUẤT CAO RTX 3060 12GB - i5 12400F -SL: 12 Slots Order 6 Hà Nội - HCM 6 slots (Cấu hình gốc)</h5>
                        <p className="mb-3 bg-warning d-inline-block px-2 py-1 rounded">
                            Bảo hành: 36 tháng
                        </p>
                        <div className="mb-3">
                            <span className="h4 me-2" style={{color: 'red'}}>22.280.000 đ</span>
                            <span className="text-muted"><s>23.990.000 đ</s></span>
                        </div>
                        <p className="mb-1">CPU Intel Core i5 12400F (Upto 4.4Ghz, 6 nhân 12 luồng, 18MB Cache, 65W) TRAY</p>
                        <p className="mb-1">Ram SSTC 16GB Bus 3200Mhz DDR4 BLACK TẢN NHIỆT</p>
                        <p className="mb-1">Ổ Cứng SSD HIKSEMI WAVE 512GB - M.2 2280 PCIe Gen3 x4 (Đọc 2500MB/s - Ghi 1025MB/s)</p>
                        <p className="mb-3">Card Màn Hình ZOTAC GAMING GeForce RTX 3060 Twin Edge 12GB</p>
                        <div className="mb-3">
                            <h5>Phân loại:</h5>
                            <div className="btn-group-vertical" role="group" aria-label="Phân loại">
                                <input type="radio" className="btn-check" name="options" id="option1" autoComplete="off" defaultChecked />
                                <label className="btn btn-outline-primary" htmlFor="option1">Lựa chọn 1</label>
                                <input type="radio" className="btn-check" name="options" id="option2" autoComplete="off" />
                                <label className="btn btn-outline-primary" htmlFor="option2">Lựa chọn 2</label>
                                <input type="radio" className="btn-check" name="options" id="option3" autoComplete="off" />
                                <label className="btn btn-outline-primary" htmlFor="option3">Lựa chọn 3</label>
                            </div>
                        </div>
                        <div className="mb-3 d-flex align-items-center gap-2">
                            <label htmlFor="quantity" className="form-label mb-0">Số lượng:</label>
                            <input type="number" className="form-control" id="quantity" defaultValue={1} min={1} style={{ width: '80px' }} />
                        </div>
                        <Link href="/cart" className="btn btn-primary btn-lg mb-3 me-2">
                            <i className="bi bi-cart-plus"></i> ĐẶT HÀNG
                        </Link>
                        <Link href="/cart" className="btn btn-outline-secondary btn-lg mb-3">
                            <i className="bi bi-cart"></i> THÊM VÀO GIỎ
                        </Link>
                    </div>
                </div>

                <div className="card mt-3">
                    <h5 className="card-header text-bg-primary p-3">THÔNG SỐ KỸ THUẬT</h5>
                    <div className="card-body">
                        <div className="row">
                            <div className="col-3 fw-bold">CPU</div>
                            <div className="col-9">Intel Core i5 12400F (Upto 4.4Ghz, 6 nhân 12 luồng, 18MB Cache, 65W) TRAY</div>
                        </div>
                        <div className="row mt-3">
                            <div className="col-3 fw-bold">Mainboard</div>
                            <div className="col-9">ASUS B760M-F PRIME DDR4</div>
                        </div>
                        <div className="row mt-3">
                            <div className="col-3 fw-bold">RAM</div>
                            <div className="col-9">SSTC 16GB Bus 3200Mhz DDR4 BLACK TẢN NHIỆT</div>
                        </div>
                        <div className="row mt-3">
                            <div className="col-3 fw-bold">SSD</div>
                            <div className="col-9">HIKSEMI WAVE 512GB - M.2 2280 PCIe Gen3 x4 (Đọc 2500MB/s - Ghi 1025MB/s)</div>
                        </div>
                        <div className="row mt-3">
                            <div className="col-3 fw-bold">PSU</div>
                            <div className="col-9">Einarex AXIS MASTER L1 650W 80 Plus Bronze</div>
                        </div>
                        <div className="row mt-3">
                            <div className="col-3 fw-bold">GPU</div>
                            <div className="col-9">COLORFUL GEFORCE RTX 5060 GAMING DUO 8GB-V</div>
                        </div>
                        <div className="row mt-3">
                            <div className="col-3 fw-bold">Vỏ Case</div>
                            <div className="col-9">XIGMATEK AQUA ML BLACK - KÈM 3 FAN ARGB</div>
                        </div>
                        <div className="row mt-3">
                            <div className="col-3 fw-bold">Tản nhiệt</div>
                            <div className="col-9">JONSBO CR-1000</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}