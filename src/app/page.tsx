import Banner from "@/components/common/Banner";
import { ProductsResponse } from "@/types/product";
import ProductSlide from "@/components/products/ProductSlide";

const categories = ["laptop,gaming", "laptop,office", "laptop,graphic", "laptop,workstation"];

export default async function Home() {
    const [gaming, office, graphic, workstation] = await Promise.all(
        categories.map(async (category) => {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product/filter/${category}?limit=15`,
                {
                    method: "GET",
                    next: { revalidate: 60 },
                },
            );

            if (!response.ok) throw new Error(`Không lấy được ${category}`);
            return (await response.json()) as ProductsResponse;
        }),
    );

    return (
        <div>
            {/* Banner chạy */}
            <Banner />

            {/* Slide sản phẩm */}
            <ProductSlide products={gaming.data} category="laptop,gaming" />
            <ProductSlide products={office.data} category="laptop,office" />
            <ProductSlide products={graphic.data} category="laptop,graphic" />
            <ProductSlide products={workstation.data} category="laptop,workstation" />
        </div>
    );
}
