import styles from "./Header.module.css";

const MobileMenu = ({ isOpen, onClose, navItems, activeTab, setActiveTab }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.mobileMenu}>
      <div className={styles.mobileMenuContent}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              onClose();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`${styles.mobileNavLink} ${
              activeTab === item.id ? styles.mobileActive : ""
            }`}
          >
            {item.label}
          </button>
        ))}
        <div className={styles.mobileFooter}>
          <a href="tel:+1234567890" className={styles.mobilePhone}>
            <Phone className={styles.mobilePhoneIcon} />
            <span>Llamar para reservas</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
