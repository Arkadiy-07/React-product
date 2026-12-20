import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Outlet,
  useParams,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  heroData,
  programsData,
  categoriesData,
  productsData,
} from "./data/siteData";
import "./App.css";

function Layout({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="app-wrapper">
      <header className="nav">
        <div className="logo" onClick={() => navigate("/")}>
          <i className="fa-brands fa-gripfire"></i>
          <h2>MUSIC LAB</h2>
        </div>

        <nav className={`nav-box ${menuOpen ? "open" : ""}`}>
          <ul>
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/programs"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Programs
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/catalog"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Catalog ({cartCount})
              </NavLink>
            </li>
          </ul>
        </nav>

        <button
          className="burger-btn"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
        </button>
      </header>

      <div className="route-bar">
        <span>Current route: </span>
        <code>{location.pathname}</code>
      </div>

      <main key={location.pathname} className="page-transition">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-container">
          <div className="brand-col">
            <h2>MUSIC LAB</h2>
            <p>
              Modern & Fun Online Music Education. Combining your original layout
              blocks with smooth animations and React Router navigation.
            </p>
          </div>

          <div className="footer-col">
            <h3>Programs</h3>
            <ul>
              {programsData.map((item) => (
                <li key={item.slug}>
                  <Link to={`/programs/${item.slug}`}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Categories</h3>
            <ul>
              {categoriesData.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/catalog/${cat.id}`}>{cat.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#instagram" onClick={(e) => e.preventDefault()}>
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#youtube" onClick={(e) => e.preventDefault()}>
                <i className="fa-brands fa-youtube"></i>
              </a>
              <a href="#telegram" onClick={(e) => e.preventDefault()}>
                <i className="fa-brands fa-telegram"></i>
              </a>
            </div>
            <div className="payments">
              <i className="fa-brands fa-cc-visa"></i>
              <i className="fa-brands fa-cc-mastercard"></i>
              <i className="fa-brands fa-cc-apple-pay"></i>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Modern & Fun Online Music Education
        </div>
      </footer>
    </div>
  );
}

function HomePage({ onAddToCart }) {
  const navigate = useNavigate();

  return (
    <>
      <section className="info-Area">
        <div className="info-box-1 info-img-1">
          <img src={heroData.image} alt={heroData.title} />
        </div>

        <div className="right-content info-box">
          <div className="info-1">
            <h3>{heroData.badge}</h3>
          </div>
          <h1 className="info-2">{heroData.title}</h1>
          <p className="info-3">{heroData.description}</p>

          <button
            className="btn-know-more"
            onClick={() => navigate("/programs")}
          >
            READ MORE <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </section>

      <section className="contact-box-wrapper">
        <div className="contact-box cards-grid">
          {programsData.map((item, idx) => (
            <div
              key={item.slug}
              className="child-box-info-1 info-box-2 stagger-card"
              style={{ animationDelay: `${idx * 0.12}s` }}
              onClick={() => navigate(`/programs/${item.slug}`)}
            >
              <h1>{item.title}</h1>
              <p>{item.shortText}</p>
              <span className="card-more-hint">
                Подробнее <i className="fa-solid fa-chevron-right"></i>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="cat-section">
        <h2 className="cat-title">DIRECTIONS & CATEGORIES</h2>
        <div className="cat-grid-1">
          {categoriesData.map((cat) => (
            <div key={cat.id} className="cat-card-1">
              <img src={cat.image} alt={cat.title} />
              <div className="cat-info-1">
                <h3>{cat.title}</h3>
                <Link to={`/catalog/${cat.id}`} className="cat-btn-1">
                  EXPLORE →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="products-section">
        <h2 className="cat-title">FEATURED GEAR & COURSES</h2>
        <div className="products-grid">
          {productsData.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-img-box">
                <span className="badge">{product.badge}</span>
                <img src={product.image} alt={product.title} />
                <button
                  className="add-to-cart-btn"
                  title="Add to cart"
                  onClick={() => onAddToCart(product)}
                >
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
              <div className="product-info">
                <h3>{product.title}</h3>
                <div className="price">{product.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function ProgramsLayout() {
  return (
    <div className="nested-container">
      <div className="nested-tabs">
        {programsData.map((prog) => (
          <NavLink
            key={prog.slug}
            to={`/programs/${prog.slug}`}
            className={({ isActive }) =>
              `nested-tab-link ${isActive ? "active" : ""}`
            }
          >
            {prog.title}
          </NavLink>
        ))}
      </div>

      <Outlet />
    </div>
  );
}

function ProgramsIndex() {
  const navigate = useNavigate();
  return (
    <div className="contact-box cards-grid">
      {programsData.map((item) => (
        <div
          key={item.slug}
          className="child-box-info-1 info-box-2"
          onClick={() => navigate(`/programs/${item.slug}`)}
        >
          <h1>{item.title}</h1>
          <p>{item.shortText}</p>
        </div>
      ))}
    </div>
  );
}

function ProgramDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const program = programsData.find((p) => p.slug === slug);

  if (!program) {
    return (
      <div className="info-box-2">
        <h2>Программа не найдена</h2>
        <button className="btn-know-more" onClick={() => navigate("/programs")}>
          Вернуться ко всем программам
        </button>
      </div>
    );
  }

  return (
    <div className="detail-card page-transition">
      <h1>{program.title}</h1>
      <div className="detail-meta">
        <span>Длительность: {program.duration}</span>
        <span>Уровень: {program.level}</span>
      </div>
      <p>{program.fullText}</p>
      <p className="muted-latin">{program.shortText}</p>

      <div className="detail-actions">
        <button className="btn-know-more" onClick={() => navigate(-1)}>
          <i className="fa-solid fa-arrow-left"></i> НАЗАД
        </button>
        <Link to="/" className="btn-know-more">
          НА ГЛАВНУЮ
        </Link>
      </div>
    </div>
  );
}

function CatalogPage({ onAddToCart }) {
  const { category } = useParams();
  const filteredProducts = category
    ? productsData.filter((p) => p.category === category)
    : productsData;

  return (
    <section className="products-section">
      <h2 className="cat-title">
        {category ? `CATEGORY: ${category.toUpperCase()}` : "ALL CATALOG"}
      </h2>

      <div className="nested-tabs">
        <NavLink
          to="/catalog"
          end
          className={({ isActive }) =>
            `nested-tab-link ${isActive ? "active" : ""}`
          }
        >
          All
        </NavLink>
        {categoriesData.map((cat) => (
          <NavLink
            key={cat.id}
            to={`/catalog/${cat.id}`}
            className={({ isActive }) =>
              `nested-tab-link ${isActive ? "active" : ""}`
            }
          >
            {cat.title}
          </NavLink>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card page-transition">
            <div className="product-img-box">
              <span className="badge">{product.badge}</span>
              <img src={product.image} alt={product.title} />
              <button
                className="add-to-cart-btn"
                onClick={() => onAddToCart(product)}
              >
                <i className="fa-solid fa-plus"></i>
              </button>
            </div>
            <div className="product-info">
              <h3>{product.title}</h3>
              <div className="price">{product.price}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
    setToast(`Добавлено: ${product.title}`);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <BrowserRouter>
      {toast && <div className="toast-notification">{toast}</div>}

      <Routes>
        <Route path="/" element={<Layout cartCount={cart.length} />}>
          <Route index element={<HomePage onAddToCart={handleAddToCart} />} />

          <Route path="programs" element={<ProgramsLayout />}>
            <Route index element={<ProgramsIndex />} />
            <Route path=":slug" element={<ProgramDetail />} />
          </Route>

          <Route
            path="catalog"
            element={<CatalogPage onAddToCart={handleAddToCart} />}
          >
            <Route
              path=":category"
              element={<CatalogPage onAddToCart={handleAddToCart} />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
