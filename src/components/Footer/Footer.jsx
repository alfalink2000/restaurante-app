import { motion } from "framer-motion";
import styles from "./Footer.module.css";
import FooterLinks from "./FooterLinks";
import FooterContact from "./FooterContact";
import { Utensils, Facebook, Instagram, Twitter } from "lucide-react";
import { openHours } from "../../data";

const Footer = ({ setActiveTab }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.wavePattern}></div>

      <motion.div
        className={styles.container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.div
          className={styles.logoContainer}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <div className={styles.logo}>
            <Utensils className={styles.logoIcon} />
            <span>Sabores</span>
          </div>
          <p className={styles.description}>
            Ofreciendo la auténtica cocina peruana desde 2010. Una experiencia
            gastronómica inolvidable en cada bocado.
          </p>
          <div className={styles.socialLinks}>
            <a href="#" className={styles.socialLink} aria-label="Facebook">
              <Facebook className={styles.socialIcon} />
            </a>
            <a href="#" className={styles.socialLink} aria-label="Instagram">
              <Instagram className={styles.socialIcon} />
            </a>
            <a href="#" className={styles.socialLink} aria-label="Twitter">
              <Twitter className={styles.socialIcon} />
            </a>
          </div>
        </motion.div>

        <FooterLinks setActiveTab={setActiveTab} />

        <FooterContact openHours={openHours} />
      </motion.div>
      <div className={styles.copyright}>
        <p>
          &copy; {new Date().getFullYear()} Sabores. Todos los derechos
          reservados.
        </p>
        <div className={styles.legalLinks}>
          <a href="#">Política de Privacidad</a>
          <span> | </span>
          <a href="#">Términos de Servicio</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
