import { Link } from "react-router-dom";
import { categories } from "../data.jsx";
import ProductCard from "../components/ProductCard";

function HomePage({
  products,
  searchText,
  selectedSizes,
  onSelectSize,
  onAddToCart,
  onToggleLike,
  likedProductIds,
  language,
}) {
  const isSv = language === "sv";
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <main className="container">
      <section className="front-banner">
        <div className="front-banner-content">
          <h1>
            {isSv
              ? "Stil som känns rätt - varje dag."
              : "Style that feels right - every day."}
          </h1>
          <p>
            {isSv
              ? "På GooseNest är varje plagg handplockat för att ge dig kvalitet, komfort och personlig stil i samma look."
              : "At GooseNest, every piece is handpicked to give you quality, comfort, and personal style in one look."}
          </p>
          <blockquote>
            {isSv
              ? '"Mode bleknar, bara stil förblir densamma." - Coco Chanel'
              : '"Fashion fades, only style remains the same." - Coco Chanel'}
          </blockquote>
        </div>
      </section>

      <section className="hero">
        <div className="hero-text">
          <h1>NYHETER!</h1>
          <p>
            {isSv
              ? "Klicka vidare till nyheter och hitta nya favoriter med storlekar från S till XL."
              : "Go to new arrivals and find new favorites with sizes from S to XL."}
          </p>
          <Link to="/section/Nyheter" className="hero-link-btn">
            {isSv ? "Gå till Nyheter" : "Go to New Arrivals"}
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80"
          alt="Modell med vit t-shirt"
        />
      </section>

      <section className="categories">
        {categories.map((category) => (
          <article className="category-card" key={category.image}>
            <img src={category.image} alt={category.alt} />
            <h3>{category.title}</h3>
            <Link to={`/section/${category.filter}`} className="category-link">
              {isSv ? "Visa" : "Show"} {category.filter}
            </Link>
          </article>
        ))}
      </section>

      <section className="products">
        {filteredProducts.map((product) => (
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
        {filteredProducts.length === 0 && (
          <p className="empty-state">
            {isSv
              ? "Ingen produkt matchade din sökning."
              : "No product matched your search."}
          </p>
        )}
      </section>
    </main>
  );
}

export default HomePage;
