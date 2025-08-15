import styles from "./Contact.module.css";

const ReservationForm = () => {
  return (
    <div className={styles.formContainer}>
      <h3 className={styles.formTitle}>Reserva tu Mesa</h3>
      <form className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Nombre</label>
          <input
            type="text"
            className={styles.formInput}
            placeholder="Tu nombre"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Email</label>
          <input
            type="email"
            className={styles.formInput}
            placeholder="tu@email.com"
          />
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Fecha</label>
            <input type="date" className={styles.formInput} />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Hora</label>
            <select className={styles.formInput}>
              <option>12:00</option>
              <option>13:00</option>
              <option>14:00</option>
              <option>19:00</option>
              <option>20:00</option>
              <option>21:00</option>
            </select>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Número de Personas</label>
          <select className={styles.formInput}>
            <option>2 personas</option>
            <option>4 personas</option>
            <option>6 personas</option>
            <option>8 personas</option>
            <option>10+ personas</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Mensaje (Opcional)</label>
          <textarea
            rows="4"
            className={styles.formTextarea}
            placeholder="¿Alguna solicitud especial?"
          ></textarea>
        </div>

        <button type="submit" className={styles.submitButton}>
          Reservar Ahora
        </button>
      </form>
    </div>
  );
};

export default ReservationForm;
