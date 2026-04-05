import { CollectionPage } from "@/components/collection/CollectionPage";

const matProducts = [
  {
    id: "natural-multi-mat",
    name: "Natural - Multi-Purpose Mat",
    price: "from Tk 595.00",
    image: "https://beniboonon.com/cdn/shop/files/Natural---3_x5_---Oval_150x.jpg?v=1750484950",
    hoverImage: "https://beniboonon.com/cdn/shop/files/Natural---3_x5_---Oval_150x.jpg?v=1750484950",
    href: "/collections/multi-purpose-mats/products/natural-multi-mat",
    category: "Multi-Purpose Mats",
  },
  {
    id: "black-multi-mat",
    name: "Black - Multi-Purpose Mat",
    price: "from Tk 595.00",
    image: "https://beniboonon.com/cdn/shop/files/Black---3_x5_---Oval_150x.jpg?v=1750484950",
    hoverImage: "https://beniboonon.com/cdn/shop/files/Black---3_x5_---Oval_150x.jpg?v=1750484950",
    href: "/collections/multi-purpose-mats/products/black-multi-mat",
    category: "Multi-Purpose Mats",
  },
  {
    id: "olive-multi-mat",
    name: "Olive - Multi-Purpose Mat",
    price: "from Tk 595.00",
    image: "https://beniboonon.com/cdn/shop/files/Olive---3_x5_---Oval_150x.jpg?v=1750484950",
    hoverImage: "https://beniboonon.com/cdn/shop/files/Olive---3_x5_---Oval_150x.jpg?v=1750484950",
    href: "/collections/multi-purpose-mats/products/olive-multi-mat",
    category: "Multi-Purpose Mats",
  },
  {
    id: "rust-multi-mat",
    name: "Rust - Multi-Purpose Mat",
    price: "from Tk 595.00",
    image: "https://beniboonon.com/cdn/shop/files/Rust---3_x5_---Oval_150x.jpg?v=1750484950",
    hoverImage: "https://beniboonon.com/cdn/shop/files/Rust---3_x5_---Oval_150x.jpg?v=1750484950",
    href: "/collections/multi-purpose-mats/products/rust-multi-mat",
    category: "Multi-Purpose Mats",
  },
];

const categories = [...new Set(matProducts.map((p) => p.category))];

export default function MultiPurposeMatsPage() {
  return (
    <CollectionPage
      title="Multi-Purpose Mats"
      description="Versatile jute mats suitable for any room in your home. Natural, durable and beautifully crafted."
      products={matProducts}
      categories={categories}
    />
  );
}
