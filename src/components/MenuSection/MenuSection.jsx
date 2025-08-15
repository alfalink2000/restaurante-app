import { useState } from "react";
import styles from "./MenuSection.module.css";
import MenuCategory from "./MenuCategory";
import { menuItems } from "../../data";
import { ChevronDown, ChevronUp, Utensils } from "lucide-react";

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("entradas");

  const categories = [
    { id: "entradas", title: "Entradas", icon: <Utensils size={20} /> },
    {
      id: "platos-principales",
      title: "Platos Principales",
      icon: <Utensils size={20} />,
    },
    { id: "postres", title: "Postres", icon: <Utensils size={20} /> },
    { id: "bebidas", title: "Bebidas", icon: <Utensils size={20} /> },
  ];

  return (
    <section className={styles.section} id="menu">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Nuestra Carta</span>
          <h2 className={styles.title}>Explora Nuestro Menú</h2>
          <p className={styles.subtitle}>
            Una experiencia gastronómica que celebra los sabores auténticos del
            Perú, elaborada con ingredientes frescos y técnicas tradicionales
          </p>
        </div>

        <div className={styles.categoryTabs}>
          {categories.map((category) => (
            <button
              key={category.id}
              className={`${styles.categoryTab} ${
                activeCategory === category.id ? styles.activeTab : ""
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.icon}
              <span>{category.title}</span>
              {activeCategory === category.id ? (
                <ChevronUp size={18} className={styles.tabIcon} />
              ) : (
                <ChevronDown size={18} className={styles.tabIcon} />
              )}
            </button>
          ))}
        </div>

        <div className={styles.menuContent}>
          {categories.map((category) => (
            <div
              key={category.id}
              className={`${styles.categoryContainer} ${
                activeCategory === category.id ? styles.activeCategory : ""
              }`}
            >
              <MenuCategory
                title={category.title}
                items={menuItems.filter(
                  (item) => item.category === category.id
                )}
                isDessert={category.id === "postres"}
                isBeverage={category.id === "bebidas"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
