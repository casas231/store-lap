"use client";

import { useEffect, useState } from "react";
import { Province, Commune, ProvinceWithWards } from "@/types/address";
import { useAppContext } from "@/context/appContext";

export default function CustomerForm() {
    const [cityList, setCityList] = useState<Province[]>([]);
    const [districtList, setDistrictList] = useState<Commune[]>([]);
    const { user } = useAppContext();

    useEffect(() => {
        fetch("https://provinces.open-api.vn/api/v2/p/")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Tải danh sách tỉnh thất bại: ${response.status}`);
                }
                return response.json() as Promise<Province[]>;
            })
            .then(setCityList)
            .catch((error) => console.error("Lỗi khi tải danh sách tỉnh:", error));
    }, []);

    const fetchWard = (city: number) => {
        fetch(`https://provinces.open-api.vn/api/v2/p/${city}?depth=2`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Tải danh sách phường/xã thất bại: ${response.status}`);
                }
                return response.json() as Promise<ProvinceWithWards>;
            })
            .then((province) => setDistrictList(province.wards))
            .catch((error) => console.error("Lỗi khi tải danh sách phường/xã:", error));
    };

    return (
        <div className="col-md-6 customer-info">
            <h5>THÔNG TIN NGƯỜI MUA</h5>
            <p>Để tiếp tục đặt hàng, quý khách xin vui lòng nhập thông tin bên dưới</p>

            <div className="mb-3 row align-items-center">
                <label htmlFor="name" className="col-sm-3 col-form-label">
                    Họ tên
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        id="fullName"
                        defaultValue={user?.fullName}
                        required
                    />
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="phone" className="col-sm-3 col-form-label">
                    SĐT
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <input
                        type="tel"
                        name="phone"
                        className="form-control"
                        id="phone"
                        defaultValue={user?.phone}
                        required
                    />
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="email" className="col-sm-3 col-form-label">
                    Email
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        id="email"
                        defaultValue={user?.email}
                        required
                    />
                </div>
            </div>

            <div className="mb-3 row align-items-center">
                <label htmlFor="address" className="col-sm-3 col-form-label">
                    Địa chỉ
                    <span className="text-danger fw-bold">*</span>
                </label>
                <div className="col-sm-9">
                    <textarea
                        className="form-control"
                        name="address"
                        id="address"
                        defaultValue={user?.address}
                        rows={2}
                        required
                    ></textarea>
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

                            if (city) fetchWard(Number(city));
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
