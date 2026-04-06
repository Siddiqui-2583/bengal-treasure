import { notFound } from "next/navigation";
import { ProductDetailPage } from "@/components/product/ProductDetailPage";
import {
  getAllProducts,
  getProductDetail,
  getCollectionDisplayName,
  getRelatedProducts,
} from "@/lib/data";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ collection: string; productId: string }>;
}) {
  const { collection, productId } = await params;

  const product = getAllProducts().find((p) => p.id === productId);
  if (!product) notFound();

  const detail = getProductDetail(productId);
  const relatedProducts = getRelatedProducts(productId, collection);
  const collectionName = getCollectionDisplayName(collection);

  return (
    <ProductDetailPage
      name={product.name}
      images={detail.images}
      sizes={detail.sizes}
      description={detail.description}
      dimensions={detail.dimensions}
      features={detail.features}
      cleaningInstructions={detail.cleaningInstructions}
      relatedProducts={relatedProducts}
      collectionName={collectionName}
      collectionHref={`/collections/${collection}`}
    />
  );
}
