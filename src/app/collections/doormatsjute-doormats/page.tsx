import { CollectionPage } from "@/components/collection/CollectionPage";
import { doormatProducts } from "@/lib/data";

const categories = [...new Set(doormatProducts.map((p) => p.category))];

export default function DoormatsPage() {
  return (
    <CollectionPage
      title="Doormats"
      description="Welcome your guests with our unique collection of braided jute doormats. Pick from several sizes and shapes to perfectly complement your homes!"
      products={doormatProducts}
      categories={categories}
    />
  );
}
