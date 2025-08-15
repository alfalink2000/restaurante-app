import { useState, useEffect } from "react";
import { Utensils, Menu, X, Phone, ShoppingCart } from "lucide-react";
import styles from "./Header.module.css";
import MobileMenu from "./MobileMenu";

const Header = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "inicio", label: "Inicio" },
    { id: "menú", label: "Menú" },
    { id: "sobre-nosotros", label: "Sobre Nosotros" },
    { id: "galeria", label: "Galería" },
    { id: "testimonios", label: "Testimonios" },
    { id: "contacto", label: "Contacto" },
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <div className={styles.logoWrapper}>
          <div className={styles.logo}>
            <Utensils className={styles.logoIcon} />
            <span>Sabores</span>
          </div>
          <span className={styles.slogan}>Cocina auténtica & pasión</span>
        </div>

        <nav className={styles.desktopNav}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`${styles.navLink} ${
                activeTab === item.id ? styles.active : ""
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className={styles.ctaContainer}>
          <a href="tel:+1234567890" className={styles.phoneLink}>
            <Phone className={styles.phoneIcon} />
            <span>Reservas</span>
          </a>
          <button className={styles.cartButton}>
            <ShoppingCart className={styles.cartIcon} />
            <span className={styles.cartBadge}>0</span>
          </button>
          <button
            className={styles.menuButton}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isMenuOpen ? (
              <X className={styles.menuIcon} />
            ) : (
              <Menu className={styles.menuIcon} />
            )}
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        navItems={navItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </header>
  );
};

export default Header;
