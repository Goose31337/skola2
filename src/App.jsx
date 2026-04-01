import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import AccountPage from "./pages/AccountPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminNewProductPage from "./pages/AdminNewProductPage";
import AdminProductsPage from "./pages/AdminProductsPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import OrdersPage from "./pages/OrdersPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import ProductPage from "./pages/ProductPage";
import ReturnPolicyPage from "./pages/ReturnPolicyPage";
import SectionPage from "./pages/SectionPage";
import { getFinalPrice, initialProducts, navLinks } from "./data.jsx";

function mergeProducts(baseProducts, extraProducts) {
  const result = [...baseProducts];

  extraProducts.forEach((item) => {
    const exists = result.some(
      (baseItem) =>
        (item.sku && baseItem.sku === item.sku) ||
        baseItem.name.toLowerCase() === item.name.toLowerCase()
    );
    if (!exists) {
      result.push(item);
    }
  });

  return result;
}

function App() {
  const [products, setProducts] = useState(() => {
    const raw = localStorage.getItem("goosenest-products");
    if (!raw) return initialProducts;
    const storedProducts = JSON.parse(raw);
    return mergeProducts(initialProducts, storedProducts);
  });
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem("goosenest-admin") === "1";
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const raw = localStorage.getItem("goosenest-current-user");
    return raw ? JSON.parse(raw) : null;
  });
  const [ordersByUser, setOrdersByUser] = useState(() => {
    const raw = localStorage.getItem("goosenest-orders");
    return raw ? JSON.parse(raw) : {};
  });
  const [searchText, setSearchText] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [likedProductIds, setLikedProductIds] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("sv");
  const [flyCart, setFlyCart] = useState(null);
  const [flyLike, setFlyLike] = useState(null);
  const cartButtonRef = useRef(null);
  const favoriteRef = useRef(null);
  const isSv = language === "sv";
  const sectionLabels = {
    Alla: isSv ? "Alla" : "All",
    Nyheter: isSv ? "Nyheter" : "New Arrivals",
    Topplistan: isSv ? "Topplistan" : "Top List",
    Rea: isSv ? "Rea" : "Sale",
    Kampanjer: isSv ? "Kampanjer" : "Campaigns",
  };

  useEffect(() => {
    document.body.classList.toggle("dark-mode", theme === "dark");
  }, [theme]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("goosenest-current-user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("goosenest-current-user");
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("goosenest-orders", JSON.stringify(ordersByUser));
  }, [ordersByUser]);

  useEffect(() => {
    localStorage.setItem("goosenest-products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("goosenest-admin", isAdminLoggedIn ? "1" : "0");
  }, [isAdminLoggedIn]);

  function selectSize(productId, size) {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  }

  function toggleLike(productId, clickEvent) {
    setLikedProductIds((prevIds) =>
      prevIds.includes(productId)
        ? prevIds.filter((id) => id !== productId)
        : [...prevIds, productId]
    );

    // Small visual feedback: fly a heart icon to the favorite counter.
    if (clickEvent?.currentTarget && favoriteRef.current) {
      const startRect = clickEvent.currentTarget.getBoundingClientRect();
      const endRect = favoriteRef.current.getBoundingClientRect();
      const id = Date.now() + 1;

      setFlyLike({
        id,
        startX: startRect.left + startRect.width / 2,
        startY: startRect.top + startRect.height / 2,
        endX: endRect.left + endRect.width / 2,
        endY: endRect.top + endRect.height / 2,
      });

      setTimeout(() => {
        setFlyLike((prev) => (prev?.id === id ? null : prev));
      }, 700);
    }
  }

  function addToCart(product, clickEvent) {
    const size = selectedSizes[product.id] || "M";
    const finalPrice = getFinalPrice(product);
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.id === product.id && item.size === size
      );
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, price: finalPrice, size, quantity: 1 }];
    });
    setIsCartOpen(true);

    // Small visual feedback: fly a cart icon to the cart button.
    if (clickEvent?.currentTarget && cartButtonRef.current) {
      const startRect = clickEvent.currentTarget.getBoundingClientRect();
      const endRect = cartButtonRef.current.getBoundingClientRect();
      const id = Date.now();

      setFlyCart({
        id,
        startX: startRect.left + startRect.width / 2,
        startY: startRect.top + startRect.height / 2,
        endX: endRect.left + endRect.width / 2,
        endY: endRect.top + endRect.height / 2,
      });

      setTimeout(() => {
        setFlyCart((prev) => (prev?.id === id ? null : prev));
      }, 700);
    }
  }

  function removeFromCart(productId, size) {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId && item.size === size
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function createAccount(formData) {
    const raw = localStorage.getItem("goosenest-accounts");
    const accounts = raw ? JSON.parse(raw) : [];
    const exists = accounts.some((acc) => acc.email === formData.email);
    if (exists) return false;

    const updated = [...accounts, formData];
    localStorage.setItem("goosenest-accounts", JSON.stringify(updated));
    setCurrentUser({ email: formData.email, firstName: formData.firstName });
    return true;
  }

  function login(email, password) {
    const raw = localStorage.getItem("goosenest-accounts");
    const accounts = raw ? JSON.parse(raw) : [];
    const found = accounts.find(
      (acc) => acc.email === email && acc.password === password
    );
    if (!found) return false;
    setCurrentUser({ email: found.email, firstName: found.firstName });
    return true;
  }

  function placeOrder() {
    if (!currentUser || cartItems.length === 0) return;

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      items: cartItems,
      total: cartTotal,
    };

    setOrdersByUser((prev) => {
      const userOrders = prev[currentUser.email] || [];
      return {
        ...prev,
        [currentUser.email]: [newOrder, ...userOrders],
      };
    });

    setCartItems([]);
  }

  function adminLogin(username, password) {
    if (username === "admin" && password === "admin123") {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  }

  function adminLogout() {
    setIsAdminLoggedIn(false);
  }

  function addProductFromAdmin(newProduct) {
    const id = Date.now();
    const product = {
      id,
      name: newProduct.name,
      price: Number(newProduct.price),
      category: newProduct.category,
      image: newProduct.image,
      sku: newProduct.sku,
      brand: newProduct.brand,
      isNew: newProduct.category === "Nyheter",
      descriptionSv:
        newProduct.description || `${newProduct.name} - ny produkt från GooseNest.`,
      descriptionEn:
        newProduct.description || `${newProduct.name} - new product from GooseNest.`,
    };
    setProducts((prev) => mergeProducts(prev, [product]));
  }

  function loadDemoProducts() {
    const demo = [
      {
        id: Date.now(),
        name: "Svart T-Shirt",
        sku: "AAA111",
        price: 199,
        category: "Nyheter",
        image: "/images/svart-tshirt.png",
        isNew: true,
        descriptionSv: "Demo-produkt från admin.",
        descriptionEn: "Demo product from admin.",
      },
      {
        id: Date.now() + 1,
        name: "Vit T-Shirt",
        sku: "BBB111",
        price: 199,
        category: "Topplistan",
        image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=700&q=80",
        isNew: false,
        descriptionSv: "Demo-produkt från admin.",
        descriptionEn: "Demo product from admin.",
      },
    ];
    setProducts((prev) => mergeProducts(prev, demo));
  }

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );
  const likedProducts = useMemo(
    () => products.filter((item) => likedProductIds.includes(item.id)),
    [products, likedProductIds]
  );

  return (
    <>
      <header className="top-bar">
        <div className="container top-content">
          <Link to="/" className="logo">
            GooseNest
          </Link>

          <form className="search-form" onSubmit={(event) => event.preventDefault()}>
            <input
              type="text"
              placeholder={isSv ? "Sök produkt" : "Search product"}
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
            <button type="submit">{isSv ? "Sök" : "Search"}</button>
          </form>

          <div className="icons">
            <button
              type="button"
              className="cart-toggle-btn favorite-toggle-btn"
              ref={favoriteRef}
              onClick={() => setIsFavoritesOpen((prev) => !prev)}
            >
              ♡ {likedProductIds.length}
            </button>
            <button
              type="button"
              className="cart-toggle-btn"
              ref={cartButtonRef}
              onClick={() => setIsCartOpen((prev) => !prev)}
            >
              🛒 {cartCount}
            </button>
            <div className="toggle-stack">
              <label id="theme-toggle-button" aria-label="Toggle dark mode">
                <input
                  id="toggle"
                  type="checkbox"
                  checked={theme === "dark"}
                  onChange={(event) =>
                    setTheme(event.target.checked ? "dark" : "light")
                  }
                />
                <svg viewBox="0 0 70 36" xmlns="http://www.w3.org/2000/svg">
                  <rect id="container" x="1" y="1" width="68" height="34" rx="17" fill="#87ceeb" />

                  <g id="stars">
                    <circle cx="44" cy="10" r="1.2" fill="#fff" />
                    <circle cx="50" cy="16" r="1.1" fill="#fff" />
                    <circle cx="58" cy="12" r="1.1" fill="#fff" />
                  </g>

                  <g id="cloud">
                    <ellipse cx="21" cy="23" rx="10" ry="5.5" fill="#fff" />
                    <ellipse cx="14.5" cy="23" rx="4.5" ry="3.5" fill="#fff" />
                    <ellipse cx="27.5" cy="22.5" rx="4.5" ry="3.5" fill="#fff" />
                  </g>

                  <g id="button" transform="translate(2, 2.333)">
                    <circle cx="15" cy="15" r="12.5" fill="#ffffff" />
                    <circle id="sun" cx="15" cy="15" r="6.5" fill="#ffcf4d" />
                    <path
                      id="moon"
                      d="M19 15a6 6 0 1 1-6-6a5.2 5.2 0 0 0 6 6z"
                      fill="#dbe7ff"
                    />
                  </g>

                  <g id="patches">
                    <circle cx="51" cy="20" r="1.2" fill="#9cb3d6" />
                    <circle cx="55" cy="22" r="1" fill="#9cb3d6" />
                  </g>
                </svg>
              </label>
              <div className="lang-switch" aria-label="Language switch">
                <button
                  type="button"
                  className={`lang-btn ${isSv ? "lang-btn--active" : ""}`}
                  onClick={() => setLanguage("sv")}
                >
                  SV
                </button>
                <button
                  type="button"
                  className={`lang-btn ${!isSv ? "lang-btn--active" : ""}`}
                  onClick={() => setLanguage("en")}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>

        <nav className="container nav-links">
          {navLinks.map((link) => (
            <Link key={link} className="nav-link" to={`/section/${link}`}>
              {sectionLabels[link]}
            </Link>
          ))}
        </nav>
      </header>

      {isCartOpen && (
        <section className="cart-panel">
          <div className="container">
            <div className="cart-header">
              <h3>{isSv ? "Din kundvagn" : "Your cart"}</h3>
              <button type="button" onClick={() => setIsCartOpen(false)}>
                {isSv ? "Stäng" : "Close"}
              </button>
            </div>

            {cartItems.length === 0 && (
              <p className="cart-empty">
                {isSv ? "Kundvagnen är tom just nu." : "Your cart is empty right now."}
              </p>
            )}

            {cartItems.length > 0 && (
              <>
                <ul className="cart-list">
                  {cartItems.map((item) => (
                    <li key={`${item.id}-${item.size}`} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div>
                        <p>{item.name}</p>
                        <p>
                          {isSv ? "Storlek" : "Size"}: {item.size} | {item.quantity} x{" "}
                          {item.price} SEK
                        </p>
                      </div>
                      <button type="button" onClick={() => removeFromCart(item.id, item.size)}>
                        {isSv ? "Ta bort 1" : "Remove 1"}
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="cart-footer">
                  <strong>{isSv ? "Totalt" : "Total"}: {cartTotal} SEK</strong>
                  <div className="cart-footer-actions">
                    <button type="button" onClick={() => setCartItems([])}>
                      {isSv ? "Töm kundvagn" : "Clear cart"}
                    </button>
                    {currentUser ? (
                      <button type="button" onClick={placeOrder}>
                        {isSv ? "Slutför köp" : "Place order"}
                      </button>
                    ) : (
                      <Link to="/login" className="back-link">
                        {isSv ? "Logga in för köp" : "Login to order"}
                      </Link>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {isFavoritesOpen && (
        <section className="cart-panel">
          <div className="container">
            <div className="cart-header">
              <h3>{isSv ? "Favoriter" : "Favorites"}</h3>
              <button type="button" onClick={() => setIsFavoritesOpen(false)}>
                {isSv ? "Stäng" : "Close"}
              </button>
            </div>

            {likedProducts.length === 0 && (
              <p className="cart-empty">
                {isSv ? "Du har inga favoriter ännu." : "You have no favorites yet."}
              </p>
            )}

            {likedProducts.length > 0 && (
              <ul className="cart-list">
                {likedProducts.map((item) => (
                  <li key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <p>{item.name}</p>
                      <p>{item.price} SEK</p>
                    </div>
                    <button type="button" onClick={() => toggleLike(item.id)}>
                      {isSv ? "Ta bort" : "Remove"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              searchText={searchText}
              products={products}
              selectedSizes={selectedSizes}
              onSelectSize={selectSize}
              onAddToCart={addToCart}
              onToggleLike={toggleLike}
              likedProductIds={likedProductIds}
              language={language}
            />
          }
        />
        <Route
          path="/section/:sectionName"
          element={
            <SectionPage
              products={products}
              selectedSizes={selectedSizes}
              onSelectSize={selectSize}
              onAddToCart={addToCart}
              onToggleLike={toggleLike}
              likedProductIds={likedProductIds}
              language={language}
            />
          }
        />
        <Route
          path="/product/:productId"
          element={
            <ProductPage
              products={products}
              selectedSizes={selectedSizes}
              onSelectSize={selectSize}
              onAddToCart={addToCart}
              onToggleLike={toggleLike}
              likedProductIds={likedProductIds}
              language={language}
            />
          }
        />
        <Route
          path="/returpolicy"
          element={<ReturnPolicyPage language={language} />}
        />
        <Route
          path="/integritetspolicy"
          element={<PrivacyPolicyPage language={language} />}
        />
        <Route
          path="/konto"
          element={<AccountPage language={language} onCreateAccount={createAccount} />}
        />
        <Route path="/login" element={<LoginPage language={language} onLogin={login} />} />
        <Route
          path="/admin/login"
          element={<AdminLoginPage onAdminLogin={adminLogin} />}
        />
        <Route
          path="/admin/products"
          element={
            isAdminLoggedIn ? (
              <AdminProductsPage
                products={products}
                onLoadDemoProducts={loadDemoProducts}
                onAdminLogout={adminLogout}
              />
            ) : (
              <Navigate to="/admin/login" replace />
            )
          }
        />
        <Route
          path="/admin/products/new"
          element={
            isAdminLoggedIn ? (
              <AdminNewProductPage
                onAddProduct={addProductFromAdmin}
                onAdminLogout={adminLogout}
              />
            ) : (
              <Navigate to="/admin/login" replace />
            )
          }
        />
        <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
        <Route
          path="/mina-ordrar"
          element={
            currentUser ? (
              <OrdersPage
                language={language}
                currentUser={currentUser}
                orders={ordersByUser[currentUser.email] || []}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <section className="benefits">
        <div className="container benefits-grid">
          <p className="benefit-item">
            <span>🚚</span>
            {isSv
              ? "Gratis frakt på ordrar över 499 kr"
              : "Free shipping on orders over 499 SEK"}
          </p>
          <p className="benefit-item">
            <span>⚡</span>
            {isSv
              ? "Expressfrakt inom 1-3 dagar"
              : "Express delivery within 1-3 days"}
          </p>
          <p className="benefit-item">
            <span>🛡️</span>
            {isSv ? "Säkra betalningar" : "Secure payments"}
          </p>
          <p className="benefit-item">
            <span>😊</span>
            {isSv ? "Nöjda kunder varje dag" : "Happy customers every day"}
          </p>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <h5>{isSv ? "Shopping" : "Shop"}</h5>
            <Link to="/section/Alla">{sectionLabels.Alla}</Link>
            <Link to="/section/Nyheter">{sectionLabels.Nyheter}</Link>
            <Link to="/section/Topplistan">{sectionLabels.Topplistan}</Link>
            <Link to="/section/Rea">{sectionLabels.Rea}</Link>
            <Link to="/section/Kampanjer">{sectionLabels.Kampanjer}</Link>
          </div>
          <div>
            <h5>{isSv ? "Mina Sidor" : "My Pages"}</h5>
            <Link to="/mina-ordrar">{isSv ? "Mina ordrar" : "My orders"}</Link>
            <Link to="/login">{isSv ? "Mitt konto" : "My account"}</Link>
          </div>
          <div>
            <h5>{isSv ? "Kundtjänst" : "Customer Service"}</h5>
            <Link to="/returpolicy">{isSv ? "Returpolicy" : "Return Policy"}</Link>
            <Link to="/integritetspolicy">
              {isSv ? "Integritetspolicy" : "Privacy Policy"}
            </Link>
          </div>
        </div>
        <p className="copyright">© GooseNest</p>
      </footer>

      {flyCart && (
        <span
          className="cart-fly"
          style={{
            left: `${flyCart.startX}px`,
            top: `${flyCart.startY}px`,
            "--dx": `${flyCart.endX - flyCart.startX}px`,
            "--dy": `${flyCart.endY - flyCart.startY}px`,
          }}
          aria-hidden="true"
        >
          🛒
        </span>
      )}

      {flyLike && (
        <span
          className="like-fly"
          style={{
            left: `${flyLike.startX}px`,
            top: `${flyLike.startY}px`,
            "--dx": `${flyLike.endX - flyLike.startX}px`,
            "--dy": `${flyLike.endY - flyLike.startY}px`,
          }}
          aria-hidden="true"
        >
          ♥
        </span>
      )}
    </>
  );
}

export default App;
