import { useMemo } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function SectionPage({
  products,
  selectedSizes,
  onSelectSize,
  onAddToCart,
  onToggleLike,
  likedProductIds,
  language,
}) {
  const { sectionName } = useParams();
  const isSv = language === "sv";
  const sectionLabels = {
    Alla: isSv ? "Alla" : "All",
    Nyheter: isSv ? "Nyheter" : "New Arrivals",
    Topplistan: isSv ? "Topplistan" : "Top List",
    Rea: isSv ? "Rea" : "Sale",
    Kampanjer: isSv ? "Kampanjer" : "Campaigns",
  };

  const sectionProducts = useMemo(() => {
    if (sectionName === "Alla") return products;
    return products.filter((product) => product.category === sectionName);
  }, [products, sectionName]);

  return (
    <main className="container">
      <section className="section-header">
        <h1>{sectionLabels[sectionName] || sectionName}</h1>
        <p>
          {isSv
            ? "Klicka på en produkt för detaljer och välj storlek innan du lägger i korg."
            : "Click a product for details and choose size before adding to cart."}
        </p>
      </section>

      <section className="products">
        {sectionProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            selectedSize={selectedSizes[product.id] || "M"}
            onSelectSize={onSelectSize}
            onAddToCart={onAddToCart}
            onToggleLike={onToggleLike}
            isLiked={likedProductIds.includes(product.id)}
            language={language}
          />
        ))}
        {sectionProducts.length === 0 && (
          <p className="empty-state">
            {isSv
              ? "Inga produkter hittades i denna sektion."
              : "No products were found in this section."}
          </p>
        )}
      </section>
    </main>
  );
}

export default SectionPage;
