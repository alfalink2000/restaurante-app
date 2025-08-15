import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import styles from "./Footer.module.css";

const FooterContact = ({ openHours }) => {
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      className={styles.contactContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.1 }}
    >
      <h3 className={styles.contactTitle}>Contacto</h3>
      <ul className={styles.contactList}>
        <motion.li className={styles.contactItem} variants={itemVariants}>
          <MapPin className={styles.contactIcon} />
          <span>Av. Libertador 1234, Lima</span>
        </motion.li>
        <motion.li className={styles.contactItem} variants={itemVariants}>
          <Phone className={styles.contactIcon} />
          <span>+51 123 456 789</span>
        </motion.li>
        <motion.li className={styles.contactItem} variants={itemVariants}>
          <Mail className={styles.contactIcon} />
          <span>reservas@sabores.com</span>
        </motion.li>
        <motion.li className={styles.contactItem} variants={itemVariants}>
          <Clock className={styles.contactIcon} />
          <div>
            {openHours.map((time, index) => (
              <div key={index}>
                {time.day}: {time.hours}
              </div>
            ))}
          </div>
        </motion.li>
      </ul>
    </motion.div>
  );
};

export default FooterContact;
