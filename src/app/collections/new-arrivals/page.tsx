import { CollectionPage } from "@/components/collection/CollectionPage";
import { newArrivalsProducts } from "@/lib/data";

const categories = [...new Set(newArrivalsProducts.map((p) => p.category))];

export default function NewArrivalsPage() {
  return (
    <CollectionPage
      title="New Arrivals"
      description="New arrivals are here! Sophisticated jute decor to transform your space with natural charm."
      products={newArrivalsProducts}
      categories={categories}
    />
  );
}
