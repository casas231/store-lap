import { products } from "@/data/products";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/products/ProductDetail";
import CategoryPage from "@/components/category/CategoryPage";

type Props = {
    params: Promise<{ slug: string }>;
};

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const product = products.find((product) => product.slug === slug);

    const category = ["laptop-gaming", "laptop-van-phong", "laptop-do-hoa", "laptop-mong-nhe", "phu-kien"];
    const isCategory = category.includes(slug);

    if (isCategory) {
        return <CategoryPage slug={slug} />;
    } else if (product) {
        return <ProductDetail product={product} />;
    }

    notFound();
}
