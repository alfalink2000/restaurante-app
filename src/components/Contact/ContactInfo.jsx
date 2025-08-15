import {
  MapPin,
  Phone,
  Clock,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import styles from "./Contact.module.css";

const ContactInfo = ({ openHours }) => {
  return (
    <div className={styles.infoContainer}>
      <div className={styles.infoItem}>
        <MapPin className={styles.infoIcon} />
        <div>
          <h3 className={styles.infoTitle}>Dirección</h3>
          <p className={styles.infoText}>Av. Libertador 1234, Lima, Perú</p>
        </div>
      </div>

      <div className={styles.infoItem}>
        <Phone className={styles.infoIcon} />
        <div>
          <h3 className={styles.infoTitle}>Teléfono</h3>
          <p className={styles.infoText}>+51 123 456 789</p>
        </div>
      </div>

      <div className={styles.infoItem}>
        <Clock className={styles.infoIcon} />
        <div>
          <h3 className={styles.infoTitle}>Horario</h3>
          {openHours.map((item, index) => (
            <p key={index} className={styles.infoText}>
              {item.day}: {item.hours}
            </p>
          ))}
        </div>
      </div>

      <div className={styles.socialContainer}>
        <h3 className={styles.socialTitle}>Síguenos en Redes Sociales</h3>
        <div className={styles.socialIcons}>
          <a href="#" className={styles.socialLink}>
            <Facebook className={styles.socialIcon} />
          </a>
          <a href="#" className={styles.socialLink}>
            <Instagram className={styles.socialIcon} />
          </a>
          <a href="#" className={styles.socialLink}>
            <Twitter className={styles.socialIcon} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
