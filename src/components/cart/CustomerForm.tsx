"use client";

import { useEffect, useState } from "react";
import { Province, Commune, ProvincesResponse, CommuneResponse } from "../../types/address";

export default function CustomerForm() {
    const [cityList, setCityList] = useState<Province[]>([]);
    const [districtList, setDistrictList] = useState<Commune[]>([]);

    useEffect(() => {
        fetch("https://production.cas.so/address-kit/2025-07-01/provinces")
            .then((response) => response.json())
            .then((responseJson: ProvincesResponse) => {
                setCityList(responseJson.provinces);
            });
    }, []);

    const fetchWard = (city: string) => {
        fetch(`https://production.cas.so/address-kit/2025-07-01/provinces/${city}/communes`)
            .then((response) => response.json())
            .then((responseJson: CommuneResponse) => {
                setDistrictList(responseJson.communes);
            });
    };

    return (
        <div className="col-md-6 customer-info">
            <h5>THÔNG TIN NGƯỜI MUA</h5>
            <p>Để tiếp tục đặt hàng, quý khách xin vui lòng nhập thông tin bên dưới</p>

            <div className="mb-3 row align-items-center">
                <label htmlFor="fullName" className="col-sm-3 col-form-label">
                    Họ tên
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <input type="text" name="name" className="form-control" id="name" required />
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="phone" className="col-sm-3 col-form-label">
                    SĐT
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <input type="text" name="phone" className="form-control" id="phone" required />
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="email" className="col-sm-3 col-form-label">
                    Email
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <input type="email" name="email" className="form-control" id="email" required />
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="address" className="col-sm-3 col-form-label">
                    Địa chỉ
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <textarea className="form-control" name="address" id="address" rows={2} required></textarea>
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="city" className="col-sm-3 col-form-label">
                    Tỉnh/Thành phố
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <select
                        className="form-select"
                        name="city"
                        id="city"
                        aria-label="Tỉnh/Thành phố"
                        defaultValue=""
                        required
                        onChange={(e) => {
                            const city = e.target.value;
                            // Xóa danh sách phường/xã cũ
                            setDistrictList([]);

                            if (city) fetchWard(city);
                        }}
                    >
                        <option value="">Chọn tỉnh/thành phố</option>
                        {cityList.map((city) => (
                            <option key={city.code} value={city.code}>
                                {city.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="ward" className="col-sm-3 col-form-label">
                    Phường/Xã
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <select
                        className="form-select"
                        name="ward"
                        id="ward"
                        aria-label="Phường/Xã"
                        defaultValue=""
                        required
                    >
                        <option value="">Chọn phường/xã</option>
                        {districtList.map((commune) => (
                            <option key={commune.code} value={commune.code}>
                                {commune.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="notes" className="col-sm-3 col-form-label">
                    Ghi chú
                </label>
                <div className="col-sm-9">
                    <textarea className="form-control" name="notes" id="notes" rows={3}></textarea>
                </div>
            </div>
        </div>
    );
}
