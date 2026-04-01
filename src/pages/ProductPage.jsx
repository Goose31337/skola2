import { Link, useParams } from "react-router-dom";
import { getFinalPrice, getMaterialAndCare, sizes } from "../data.jsx";
import ProductCard from "../components/ProductCard";

function ProductPage({
  products,
  selectedSizes,
  onSelectSize,
  onAddToCart,
  onToggleLike,
  likedProductIds,
  language,
}) {
  const { productId } = useParams();
  const product = products.find((item) => item.id === Number(productId));
  const isSv = language === "sv";

  if (!product) {
    return (
      <main className="container">
        <p className="empty-state">Produkten kunde inte hittas.</p>
      </main>
    );
  }

  const pickedSize = selectedSizes[product.id] || "M";
  const finalPrice = getFinalPrice(product);
  const hasDiscount = Boolean(product.discountPercent);
  const description = isSv ? product.descriptionSv : product.descriptionEn;
  const productInfo = getMaterialAndCare(product, isSv);
  const showCollectionBadge = ["Nyheter", "Kampanjer", "Topplistan"].includes(
    product.category
  );
  const categoryBadgeText = {
    Nyheter: isSv ? "Nyheter" : "New",
    Kampanjer: isSv ? "Kampanjer" : "Campaigns",
    Topplistan: isSv ? "Topplistan" : "Top List",
  };
  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container product-page-wrapper">
      <main className="product-page">
        <img src={product.image} alt={product.name} className="product-page-image" />
        <div className="product-page-info">
          <h1>{product.name}</h1>
          <div className="detail-badges">
            {showCollectionBadge && (
              <span className="new-badge">{categoryBadgeText[product.category]}</span>
            )}
            {hasDiscount && (
              <span className="discount-badge">
                {isSv ? "Rea" : "Sale"} -{product.discountPercent}%
              </span>
            )}
          </div>
          {hasDiscount ? (
            <p className="price">
              <span className="old-price">{product.price} SEK</span>{" "}
              <span className="new-price">{finalPrice} SEK</span>{" "}
              <span className="discount-inline">(-{product.discountPercent}%)</span>
            </p>
          ) : (
            <p className="price">{product.price} SEK</p>
          )}
          <p>{isSv ? "Kategori" : "Category"}: {product.category}</p>
          <p className="product-description">{description}</p>
          <div className="material-care-box">
            <h3>{isSv ? "Material & Skotsel" : "Material & Care"}</h3>
            <p>
              <strong>{isSv ? "Material" : "Material"}:</strong> {productInfo.material}
            </p>
            <p>
              <strong>{isSv ? "Skotsel" : "Care"}:</strong> {productInfo.care}
            </p>
          </div>

          <p className="size-title">{isSv ? "Välj storlek" : "Choose size"}</p>
          <div className="size-group">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                className={`size-btn ${pickedSize === size ? "active-size" : ""}`}
                onClick={() => onSelectSize(product.id, size)}
              >
                {size}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="buy-btn"
            onClick={(event) => onAddToCart(product, event)}
          >
            {isSv ? "Lägg i korg" : "Add to cart"} ({pickedSize})
          </button>

          <Link to={`/section/${product.category}`} className="back-link">
            {isSv ? "Tillbaka till" : "Back to"} {product.category}
          </Link>
        </div>
      </main>

      <section className="related-section">
        <h2>{isSv ? "Liknande produkter" : "Similar products"}</h2>
        <div className="products">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              selectedSize={selectedSizes[item.id] || "M"}
              onSelectSize={onSelectSize}
              onAddToCart={onAddToCart}
              onToggleLike={onToggleLike}
              isLiked={likedProductIds.includes(item.id)}
              language={language}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductPage;
