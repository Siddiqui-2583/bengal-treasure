import { CollectionPage } from "@/components/collection/CollectionPage";
import { newArrivalsProducts, areaRugProducts } from "@/lib/data";

const discountProducts = [...newArrivalsProducts, ...areaRugProducts].slice(0, 8).map((p) => ({
  ...p,
  price: p.price.replace(/Tk ([\d,]+)/, (_, n) => `Tk ${Math.round(parseInt(n.replace(/,/g, "")) * 0.8).toLocaleString()}`),
}));

const categories = [...new Set(discountProducts.map((p) => p.category))];

export default function DiscountCollectionPage() {
  return (
    <CollectionPage
      title="Discount Collection"
      description="Enjoy 20% off our Multi-Braid Collection! Premium jute products at unbeatable prices — limited time offer."
      products={discountProducts}
      categories={categories}
    />
  );
}
