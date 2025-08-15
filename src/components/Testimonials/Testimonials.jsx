import { motion } from "framer-motion";
import styles from "./Testimonials.module.css";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "../../data";

const Testimonials = () => {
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
    <section className={styles.section} id="testimonios">
      <div className={styles.container}>
        <div className={styles.header}>
          <motion.h2
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Lo que Dicen Nuestros Clientes
          </motion.h2>
          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            La satisfacción de nuestros clientes es nuestra mayor recompensa
          </motion.p>
        </div>

        <motion.div
          className={styles.testimonialsGrid}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </motion.div>

        <motion.div
          className={styles.rating}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className={styles.starIcon}>★</span>
          <span className={styles.ratingText}>
            4.9 de 5 basado en 248 reseñas
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
