import { CollectionPage } from "@/components/collection/CollectionPage";
import { areaRugProducts } from "@/lib/data";

const categories = [...new Set(areaRugProducts.map((p) => p.category))];

export default function AreaRugsPage() {
  return (
    <CollectionPage
      title="Area Rugs"
      description="Meticulously braided and designed to perfection, our braided collection offers elegance. Available in different shapes, choose from our collection of braided area rugs to accentuate any space!"
      products={areaRugProducts}
      categories={categories}
    />
  );
}
