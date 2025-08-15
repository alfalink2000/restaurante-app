import styles from "./Contact.module.css";
import ContactInfo from "./ContactInfo";
import ReservationForm from "./ReservationForm";
import { openHours } from "../../data";

const Contact = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Contáctanos</h2>
          <p className={styles.subtitle}>
            Estamos aquí para responder tus preguntas y ayudarte a planificar tu
            visita
          </p>

          <ContactInfo openHours={openHours} />
        </div>

        <ReservationForm />
      </div>
    </section>
  );
};

export default Contact;
