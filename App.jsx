import { useEffect, useRef, useState } from "react";
function useScrollReveal() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}
function Layout({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicWaveActive, setMusicWaveActive] = useState(true);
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
          <div
            className={`equalizer ${musicWaveActive ? "playing" : ""}`}
            title="Нажмите, чтобы включить/остановить ритм"
            onClick={(e) => {
              e.stopPropagation();
              setMusicWaveActive((prev) => !prev);
            }}
          >
          </div>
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
  const [cardsRef, cardsVisible] = useScrollReveal();
  const [catRef, catVisible] = useScrollReveal();
  const [prodRef, prodVisible] = useScrollReveal();

  return (
    <>
      <section className="info-Area">
        <div className="floating-notes" aria-hidden="true">
          <span className="note n1">♪</span>
          <span className="note n2">♫</span>
          <span className="note n3">♩</span>
          <span className="note n4">♬</span>
        </div>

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

      <section
        ref={cardsRef}
        className={`contact-box-wrapper reveal-section ${
          cardsVisible ? "is-visible" : ""
        }`}
      >
        <div className="contact-box cards-grid">
          {programsData.map((item, idx) => (
            <div
              key={item.slug}
              className="child-box-info-1 info-box-2 stagger-card"
              style={{ transitionDelay: `${idx * 0.12}s` }}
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

      <section
        ref={catRef}
        className={`cat-section reveal-section ${catVisible ? "is-visible" : ""}`}
      >
        <h2 className="cat-title">DIRECTIONS & CATEGORIES</h2>
        <div className="cat-grid-1">
          {categoriesData.map((cat, idx) => (
            <div
              key={cat.id}
              className="cat-card-1"
              style={{ transitionDelay: `${idx * 0.12}s` }}
            >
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

      <section
        ref={prodRef}
        className={`products-section reveal-section ${
          prodVisible ? "is-visible" : ""
        }`}
      >
        <h2 className="cat-title">FEATURED GEAR & COURSES</h2>
        <div className="products-grid">
          {productsData.map((product, idx) => (
            <div
              key={product.id}
              className="product-card"
              style={{ transitionDelay: `${idx * 0.12}s` }}
            >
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
