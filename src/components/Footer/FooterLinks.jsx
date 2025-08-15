import { motion } from "framer-motion";
import styles from "./Footer.module.css";

const FooterLinks = ({ setActiveTab }) => {
  const links = [
    { id: "inicio", label: "Inicio" },
    { id: "menú", label: "Menú" },
    { id: "sobre-nosotros", label: "Sobre Nosotros" },
    { id: "testimonios", label: "Testimonios" },
    { id: "contacto", label: "Contacto" },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className={styles.linksContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.1 }}
    >
      <h3 className={styles.linksTitle}>Enlaces Rápidos</h3>
      <ul className={styles.linksList}>
        {links.map((link, index) => (
          <motion.li key={link.id} variants={itemVariants}>
            <button
              onClick={() => setActiveTab(link.id)}
              className={styles.link}
              aria-label={`Ir a ${link.label}`}
            >
              {link.label}
            </button>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default FooterLinks;
