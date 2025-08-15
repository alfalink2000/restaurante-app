import { Star } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./Testimonials.module.css";

const TestimonialCard = ({ testimonial, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      className={styles.card}
      variants={cardVariants}
      whileHover={{ y: -5 }}
    >
      <div className={styles.stars}>
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`${styles.star} ${
              i < testimonial.rating ? styles.filled : ""
            }`}
          />
        ))}
      </div>
      <p className={styles.text}>"{testimonial.text}"</p>
      <div className={styles.authorContainer}>
        {testimonial.avatar && (
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className={styles.avatar}
          />
        )}
        <div className={styles.authorDetails}>
          <span className={styles.authorName}>— {testimonial.name}</span>
          {testimonial.role && (
            <span className={styles.authorRole}>{testimonial.role}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
