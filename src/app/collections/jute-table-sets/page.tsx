import { CollectionPage } from "@/components/collection/CollectionPage";

const tableProducts = [
  {
    id: "natural-table-set",
    name: "Natural - Table Set",
    price: "from Tk 850.00",
    image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/ezgif.com-gif-maker_1.webp?v=1693472207",
    hoverImage: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/ezgif.com-gif-maker_1.webp?v=1693472207",
    href: "/collections/jute-table-sets/products/natural-table-set",
    category: "Table Sets",
  },
  {
    id: "lavender-table-set",
    name: "Lavender - Table Set",
    price: "from Tk 850.00",
    image: "https://beniboonon.com/cdn/shop/products/lavender-hand-printed-braided-jute-rug-17_x27_-rect_150x.jpg?v=1603611911",
    hoverImage: "https://beniboonon.com/cdn/shop/products/bb-lavender-20_x30_-oval_150x.jpg?v=1673370647",
    href: "/collections/jute-table-sets/products/lavender-table-set",
    category: "Table Sets",
  },
  {
    id: "natural-trivet",
    name: "Natural - Trivet Set",
    price: "from Tk 495.00",
    image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/ezgif.com-gif-maker_3.webp?v=1693472311",
    hoverImage: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/ezgif.com-gif-maker_3.webp?v=1693472311",
    href: "/collections/jute-table-sets/products/natural-trivet",
    category: "Trivet Sets",
  },
  {
    id: "natural-runner",
    name: "Natural - Table Runner",
    price: "from Tk 650.00",
    image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/bb-denim-basket-set-placement.webp?v=1693472017",
    hoverImage: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/bb-denim-basket-set-placement.webp?v=1693472017",
    href: "/collections/jute-table-sets/products/natural-runner",
    category: "Table Runners",
  },
];

const categories = [...new Set(tableProducts.map((p) => p.category))];

export default function TableAccentsPage() {
  return (
    <CollectionPage
      title="Table Accents"
      description="Elevate your dining experience with our handcrafted jute table sets, trivet sets, and table runners."
      products={tableProducts}
      categories={categories}
    />
  );
}
