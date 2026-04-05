import { CollectionPage } from "@/components/collection/CollectionPage";

const basketProducts = [
  {
    id: "bb-denim-basket-set",
    name: "Denim - Basket Set",
    price: "from Tk 1,250.00",
    image: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/bb-denim-basket-set-placement.webp?v=1693472017",
    hoverImage: "https://cdn.shopify.com/s/files/1/0320/8714/6541/files/bb-denim-basket-set-placement.webp?v=1693472017",
    href: "/collections/baskets/products/denim-basket-set",
    category: "Utility Baskets",
  },
  {
    id: "burgundy-trinket-basket",
    name: "Burgundy - Trinket Basket",
    price: "from Tk 195.00",
    image: "https://beniboonon.com/cdn/shop/files/Burgundy---Trinket-Basket---set_150x.webp?v=1759143797",
    hoverImage: "https://beniboonon.com/cdn/shop/files/Burgundy---Trinket-Basket---8_-x-3_150x.webp?v=1759143805",
    href: "/collections/baskets/products/burgundy-trinket-basket",
    category: "Trinket Baskets",
  },
  {
    id: "bluewave-trinket-basket",
    name: "Bluewave - Trinket Basket",
    price: "from Tk 195.00",
    image: "https://beniboonon.com/cdn/shop/files/Bluewave---Trinket-Basket---set_150x.webp?v=1759144568",
    hoverImage: "https://beniboonon.com/cdn/shop/files/Bluewave---Trinket-Basket---8_-x-3_150x.webp?v=1759144568",
    href: "/collections/baskets/products/bluewave-trinket-basket",
    category: "Trinket Baskets",
  },
  {
    id: "sandstone-trinket-basket",
    name: "Sandstone - Trinket Basket",
    price: "from Tk 195.00",
    image: "https://beniboonon.com/cdn/shop/files/Sandstone---Trinket-Basket---set_150x.webp?v=1759144400",
    hoverImage: "https://beniboonon.com/cdn/shop/files/Sandstone---Trinket-Basket---8_-x-3_150x.webp?v=1759144400",
    href: "/collections/baskets/products/sandstone-trinket-basket",
    category: "Trinket Baskets",
  },
  {
    id: "raven-trinket-basket",
    name: "Raven - Trinket Basket",
    price: "from Tk 195.00",
    image: "https://beniboonon.com/cdn/shop/files/Raven---Trinket-Basket---set_150x.webp?v=1759144384",
    hoverImage: "https://beniboonon.com/cdn/shop/files/Raven---Trinket-Basket---8_-x-3_150x.webp?v=1759144384",
    href: "/collections/baskets/products/raven-trinket-basket",
    category: "Trinket Baskets",
  },
];

const categories = [...new Set(basketProducts.map((p) => p.category))];

export default function BasketsPage() {
  return (
    <CollectionPage
      title="Baskets"
      description="Handcrafted jute baskets perfect for storage and home decoration. Eco-friendly, durable, and beautifully made."
      products={basketProducts}
      categories={categories}
    />
  );
}
