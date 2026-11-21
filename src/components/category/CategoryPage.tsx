import Link from "next/link";
import FilterPrice from "@/components/category/FilterPrice";
import FilterBrand from "@/components/category/FilterBrand";
import FilterCPU from "@/components/category/FilterCPU";
import FilterStorage from "@/components/category/FilterStorage";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

type Props = {
    slug: string;
};

export default function CategoryPage({ slug }: Props) {
    const category: Record<string, string> = {
        "laptop-gaming": "LAPTOP GAMING",
        "laptop-van-phong": "LAPTOP VĂN PHÒNG",
        "laptop-do-hoa": "LAPTOP ĐỒ HỌA",
        "laptop-mong-nhe": "LAPTOP MỎNG NHẸ",
        "phu-kien": "PHỤ KIỆN",
    };

    return (
        <div className="row mt-3 gx-3">
            {/* Thanh điều hướng */}
            <nav className="col-12" aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <Link className="text-decoration-none" href="/">
                            Trang chủ
                        </Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        {category[slug]}
                    </li>
                </ol>
            </nav>

            <div className="col-12 col-md-2 d-none d-md-block">
                <div className="bg-white border rounded p-3">
                    <div className="bg-white border mb-3 justify-content-center align-items-center d-none d-md-flex">
                        <div className="fw-bold">LỌC SẢN PHẨM</div>
                    </div>

                    <FilterPrice />

                    <div className="fw-bold mt-3">LỌC SẢN PHẨM</div>
                    <div className="border-bottom my-3"></div>

                    <FilterBrand />
                    <FilterCPU />
                    <FilterStorage />
                </div>
            </div>

            <div className="d-flex d-md-none gap-2 mb-3 position-relative">
                <div className="dropdown position-static priceDropdown">
                    <button
                        className="btn btn-outline-dark dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                        data-bs-display="static"
                        data-bs-auto-close="outside"
                        aria-expanded="false"
                    >
                        Giá
                    </button>

                    <div className="dropdown-menu p-3" style={{ left: 8, right: 8, width: "auto" }}>
                        <FilterPrice />
                    </div>
                </div>

                <div className="dropdown position-static featureDropdown">
                    <button
                        className="btn btn-outline-dark dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                        data-bs-display="static"
                        data-bs-auto-close="outside"
                        aria-expanded="false"
                    >
                        Lọc sản phẩm
                    </button>

                    <div className="dropdown-menu p-3" style={{ left: 8, right: 8, width: "auto" }}>
                        <FilterBrand />
                        <FilterCPU />
                        <FilterStorage />
                    </div>
                </div>
            </div>

            <div className="col-12 col-md-10">
                <div className="">
                    <div className="justify-content-between align-items-center d-flex">
                        <div className="fw-bold">
                            Tìm thấy <span className="text-primary">{products.length}</span> sản phẩm
                        </div>

                        <select className="form-select w-auto" aria-label="Sắp xếp theo" defaultValue="0">
                            <option value="0">Sắp xếp theo</option>
                            <option value="1">Giá tăng dần</option>
                            <option value="2">Giá giảm dần</option>
                            <option value="3">Tên A-Z</option>
                        </select>
                    </div>

                    <ProductCard />
                </div>
            </div>
        </div>
    );
}
