import { useEffect, useState } from "react";
import styles from "./Hero.module.css";
import { ArrowRight, ChevronDown } from "lucide-react";

const Hero = ({ setActiveTab }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
    "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80",
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className={styles.hero}>
      <div className={styles.slideshow}>
        {images.map((img, index) => (
          <div
            key={index}
            className={`${styles.slide} ${
              index === currentImage ? styles.active : ""
            }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
      </div>

      <div
        className={`${styles.overlay} ${isScrolled ? styles.scrolled : ""}`}
      ></div>

      <div className={styles.content}>
        <div className={styles.textContent}>
          <div className={styles.badge}>
            <span>Restaurante Gourmet</span>
          </div>
          <h1 className={styles.title}>
            <span className={styles.titleLine}>Sabores</span>
            <span className={styles.titleLine}>Auténticos</span>
          </h1>
          <p className={styles.subtitle}>
            Descubre la verdadera esencia de la cocina peruana en un ambiente
            elegante y acogedor
          </p>

          <div className={styles.buttons}>
            <button
              onClick={() => setActiveTab("menú")}
              className={styles.primaryButton}
            >
              <span>Explorar Menú</span>
              <ArrowRight className={styles.buttonIcon} />
            </button>
            <button
              onClick={() => setActiveTab("contacto")}
              className={styles.secondaryButton}
            >
              Reservar Mesa
            </button>
          </div>
        </div>
      </div>

      <button
        className={styles.scrollIndicator}
        onClick={() =>
          window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
        }
        aria-label="Desplazarse hacia abajo"
      >
        <ChevronDown className={styles.scrollIcon} />
      </button>
    </section>
  );
};

export default Hero;
