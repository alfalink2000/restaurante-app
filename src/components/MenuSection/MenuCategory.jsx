import styles from "./MenuSection.module.css";
import { Star } from "lucide-react";
import Spicy from "./SpicyIcon";

const MenuCategory = ({ title, items, isDessert, isBeverage }) => {
  return (
    <div className={styles.category}>
      <h3 className={styles.categoryTitle}>
        <span>{title}</span>
      </h3>

      <div
        className={`${styles.itemsContainer} ${
          isDessert ? styles.dessertGrid : ""
        } ${isBeverage ? styles.beverageGrid : ""}`}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className={`${styles.menuItem} ${
              isDessert ? styles.dessertItem : ""
            } ${isBeverage ? styles.beverageItem : ""}`}
          >
            <div className={styles.itemHeader}>
              <div>
                <h4 className={styles.itemName}>
                  {item.name}
                  {item.isPopular && (
                    <span className={styles.popularBadge}>
                      <Star size={14} />
                      <span>Popular</span>
                    </span>
                  )}
                  {item.isSpicy && (
                    <span className={styles.spicyBadge}>
                      <Spicy size={14} />
                      <span>Picante</span>
                    </span>
                  )}
                </h4>
                {item.ingredients && (
                  <p className={styles.itemIngredients}>{item.ingredients}</p>
                )}
              </div>
              <span className={styles.itemPrice}>{item.price}</span>
            </div>

            <p className={styles.itemDescription}>{item.description}</p>

            {item.recommendation && (
              <div className={styles.recommendation}>
                <span>Recomendación del chef:</span> {item.recommendation}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuCategory;
