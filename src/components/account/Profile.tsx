"use client";

import { useEffect, useState } from "react";
import { Province, Commune, ProvinceWithWards } from "@/types/address";
import { useAppContext } from "@/context/appContext";
import { toast } from "react-toastify";

export default function Profile() {
    const { user } = useAppContext();
    const [cityList, setCityList] = useState<Province[]>([]);
    const [districtList, setDistrictList] = useState<Commune[]>([]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log("Form data:", {
            name: formData.get("name"),
            email: formData.get("email"),
            address: formData.get("address"),
            city: formData.get("city") == "" ? user?.city : formData.get("city"),
            ward: formData.get("ward") == "" ? user?.ward : formData.get("ward"),
            phone: formData.get("phone"),
        });

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/profile/update`, {
                credentials: "include",
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: user?.id,
                    fullName: formData.get("name"),
                    address: formData.get("address"),
                    city: formData.get("city") == "" ? user?.city : formData.get("city"),
                    ward: formData.get("ward") == "" ? user?.ward : formData.get("ward"),
                    phone: formData.get("phone"),
                }),
            });

            const resData = await response.json();
            if (resData.status === "success") {
                toast.success(resData.message);
            } else {
                toast.error(resData.error ? (Object.values(resData.error)[0] as string) : resData.message);
            }
        } catch (error) {
            console.error(error);
            toast.error("Đã có lỗi xảy ra, vui lòng thử lại sau.");
        }
    };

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
        <div className="profile mx-3 my-3">
            <h3 className="mt-3">Cập nhật thông tin cá nhân</h3>

            <form className="mt-3" onSubmit={handleSubmit}>
                <div className="row mb-3 align-items-center">
                    <label htmlFor="name" className="col-sm-3 col-form-label">
                        Họ tên
                    </label>
                    <div className="col-sm-9">
                        <input
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                            defaultValue={user?.fullName || ""}
                        />
                    </div>
                </div>

                <div className="row mb-3 align-items-center">
                    <label htmlFor="email" className="col-sm-3 col-form-label">
                        Email
                    </label>
                    <div className="col-sm-9">
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            defaultValue={user?.email || ""}
                            disabled
                        />
                    </div>
                </div>

                <div className="row mb-3 align-items-center">
                    <label htmlFor="address" className="col-sm-3 col-form-label">
                        Địa chỉ nhà
                    </label>
                    <div className="col-sm-9">
                        <input
                            type="text"
                            className="form-control"
                            id="address"
                            name="address"
                            defaultValue={user?.address || ""}
                        />
                    </div>
                </div>

                <div className="row mb-3 align-items-center">
                    <label htmlFor="city" className="col-sm-3 col-form-label">
                        Tỉnh/Thành phố
                    </label>
                    <div className="col-sm-9">
                        <select
                            className="form-select"
                            id="city"
                            name="city"
                            aria-label="Tỉnh/Thành phố"
                            defaultValue={cityList.filter((city) => String(city.code) == user?.city)[0]?.code || ""}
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

                <div className="row mb-3 align-items-center">
                    <label htmlFor="ward" className="col-sm-3 col-form-label">
                        Phường/Xã
                    </label>
                    <div className="col-sm-9">
                        <select
                            className="form-select"
                            id="ward"
                            name="ward"
                            aria-label="Phường/Xã"
                            defaultValue={
                                districtList.filter((commune) => String(commune.code) == user?.ward)[0]?.code || ""
                            }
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

                <div className="row mb-3 align-items-center">
                    <label htmlFor="phone" className="col-sm-3 col-form-label">
                        Số điện thoại
                    </label>
                    <div className="col-sm-9">
                        <input
                            type="text"
                            className="form-control"
                            id="phone"
                            name="phone"
                            defaultValue={user?.phone || ""}
                        />
                    </div>
                </div>

                <div className="row mb-3 align-items-center">
                    <div className="col-sm-3"></div>
                    <div className="col-sm-9">
                        <button type="submit" className="btn btn-danger px-4 py-2">
                            THAY ĐỔI
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
