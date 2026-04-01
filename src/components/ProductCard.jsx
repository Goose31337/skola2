import { useState } from "react";
import { Link } from "react-router-dom";
import { getFinalPrice, sizes } from "../data.jsx";

function ProductCard({
  product,
  selectedSize,
  onSelectSize,
  onAddToCart,
  onToggleLike,
  isLiked,
  language,
}) {
  const isSv = language === "sv";
  const finalPrice = getFinalPrice(product);
  const hasDiscount = Boolean(product.discountPercent);
  const [tiltStyle, setTiltStyle] = useState({});
  const showCollectionBadge = ["Nyheter", "Kampanjer", "Topplistan"].includes(
    product.category
  );
  const categoryBadgeText = {
    Nyheter: isSv ? "Nyheter" : "New",
    Kampanjer: isSv ? "Kampanjer" : "Campaigns",
    Topplistan: isSv ? "Topplistan" : "Top List",
  };

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 8;
    const rotateX = ((centerY - y) / centerY) * 8;

    setTiltStyle({
      transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
    });
  }

  function resetTilt() {
    setTiltStyle({});
  }

  return (
    <article
      className="product-card tilt-card"
      style={tiltStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <Link className="product-link-image" to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} />
      </Link>

      <Link className="product-link-title" to={`/product/${product.id}`}>
        <h4>{product.name}</h4>
      </Link>

      {hasDiscount ? (
        <p className="price">
          <span className="old-price">{product.price} SEK</span>{" "}
          <span className="new-price">{finalPrice} SEK</span>
        </p>
      ) : (
        <p className="price">{product.price} SEK</p>
      )}
      <p className="product-category">{product.category}</p>

      {showCollectionBadge && (
        <p className="new-badge">{categoryBadgeText[product.category]}</p>
      )}
      {hasDiscount && (
        <p className="discount-badge">
          {isSv ? "Rea" : "Sale"} -{product.discountPercent}%
        </p>
      )}

      <div className="size-group">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            className={`size-btn ${selectedSize === size ? "active-size" : ""}`}
            onClick={() => onSelectSize(product.id, size)}
          >
            {size}
          </button>
        ))}
      </div>

      <div className="product-actions">
        <button type="button" onClick={(event) => onAddToCart(product, event)}>
          {isSv ? "Lägg i korg" : "Add to cart"} ({selectedSize})
        </button>
        <button
          type="button"
          className={`like-btn ${isLiked ? "liked" : ""}`}
          onClick={(event) => onToggleLike(product.id, event)}
        >
          {isLiked ? "♥" : "♡"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
