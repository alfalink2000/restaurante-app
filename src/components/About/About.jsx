import styles from "./About.module.css";
import { ChefHat, Utensils, Award, Users } from "lucide-react";

const About = ({ setActiveTab }) => {
  return (
    <section className={styles.section} id="sobre-nosotros">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.sectionHeader}>
            <span className={styles.subtitle}>Nuestra Esencia</span>
            <h2 className={styles.title}>
              <span className={styles.titleHighlight}>Sabores</span> que Cuentan
              Historias
            </h2>
          </div>

          <p className={styles.text}>
            Fundado en 2010, <strong>Sabores</strong> nació de la pasión por
            compartir la auténtica cocina peruana con el mundo. Nuestro chef
            ejecutivo, Juan Pérez, trae más de 25 años de experiencia en los
            mejores restaurantes de Lima y Cusco, combinando técnicas
            tradicionales con ingredientes locales frescos.
          </p>

          <div className={styles.highlightBox}>
            <div className={styles.quoteIcon}>“</div>
            <p className={styles.highlightText}>
              Cada plato es una obra maestra que honra nuestra herencia
              culinaria, desde los sabores costeros del ceviche hasta los aromas
              andinos del ají de gallina.
            </p>
            <div className={styles.quoteAuthor}>— Chef Juan Pérez</div>
          </div>

          <div className={styles.stats}>
            <div className={styles.statItem}>
              <div className={styles.statIcon}>
                <ChefHat className={styles.icon} />
              </div>
              <div className={styles.statNumber}>15+</div>
              <div className={styles.statLabel}>Años de Tradición</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statIcon}>
                <Utensils className={styles.icon} />
              </div>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Ingredientes Locales</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statIcon}>
                <Users className={styles.icon} />
              </div>
              <div className={styles.statNumber}>1000+</div>
              <div className={styles.statLabel}>Sonrisas Servidas</div>
            </div>
          </div>

          <div className={styles.buttonGroup}>
            <button
              onClick={() => setActiveTab("menú")}
              className={styles.primaryButton}
            >
              Explorar Menú
            </button>
            <button
              onClick={() => setActiveTab("contacto")}
              className={styles.secondaryButton}
            >
              Reservar Mesa
            </button>
          </div>
        </div>

        <div className={styles.imageContainer}>
          <div className={styles.imageWrapper}>
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80"
              alt="Chef preparando comida tradicional peruana"
              className={styles.image}
              loading="lazy"
            />
            <div className={styles.imageOverlay}></div>
          </div>

          <div className={styles.ratingBadge}>
            <Award className={styles.awardIcon} />
            <div className={styles.ratingContent}>
              <div className={styles.ratingStars}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={styles.starIcon}>
                    ★
                  </span>
                ))}
              </div>
              <div className={styles.ratingScore}>4.9/5</div>
              <div className={styles.ratingLabel}>En TripAdvisor</div>
            </div>
          </div>

          <div className={styles.experienceBadge}>
            <div className={styles.experienceYears}>15+</div>
            <div className={styles.experienceText}>Años de Experiencia</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
