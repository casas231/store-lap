import Link from "next/link";
import FilterPrice from "@/components/category/FilterPrice";
import FilterBrand from "@/components/category/FilterBrand";
import FilterCPU from "@/components/category/FilterCPU";
import FilterStorage from "@/components/category/FilterStorage";
import ProductCard from "@/components/products/ProductCard";
import ProductSort from "@/components/category/ProductSort";

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{
    cpu?: string;
    ram?: string;
    card?: string;
    storage?: string;
    brand?: string;
    priceRange?: string;
    orderBy?: string;
    order?: string;
    page?: string;
  }>;
}) {
  const { category } = await params;
  const searchParam = await searchParams;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/filter/${category}?orderBy=${searchParam.orderBy ?? "id"}&order=${searchParam.order ?? "1"}&page=${searchParam.page ?? "1"}&limit=10&brand=${searchParam.brand ?? "[]"}&cpu=${searchParam.cpu ?? "[]"}&ram=${searchParam.ram ?? "[]"}&storage=${searchParam.storage ?? "[]"}&priceRange=${searchParam.priceRange ?? "[]"}`,
    {
      cache: "no-store",
      credentials: "include",
      method: "GET",
    },
  );

  const productList = await response.json();
  const categoryName: Record<string, string> = {
    "laptop-gaming": "LAPTOP GAMING",
    "laptop-office": "LAPTOP VĂN PHÒNG",
    "laptop-graphic": "LAPTOP ĐỒ HỌA",
    "laptop-thin": "LAPTOP MỎNG NHẸ",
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
            {categoryName[category]}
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
        <div className="justify-content-between align-items-center d-flex">
          <div className="fw-bold">
            Tìm thấy <span className="text-primary">{productList.data.length}</span> sản phẩm
          </div>

          {/* <select className="form-select w-auto" aria-label="Sắp xếp theo" defaultValue="0">
            <option value="0">Sắp xếp theo</option>
            <option value="1">Giá tăng dần</option>
            <option value="2">Giá giảm dần</option>
            <option value="3">Tên A-Z</option>
          </select> */}
          <ProductSort />
        </div>

        {/* <ProductCard /> */}
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 mt-3">
          {productList.data.map((product: any, index: number) => {
            return <ProductCard key={index} product={product} />;
          })}
        </div>
      </div>
    </div>
  );
}
