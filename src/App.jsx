import { useState } from "react";
import styles from "./App.module.css";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import MenuSection from "./components/MenuSection/MenuSection";
import About from "./components/About/About";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const App = () => {
  const [activeTab, setActiveTab] = useState("inicio");

  const renderContent = () => {
    switch (activeTab) {
      case "inicio":
        return <Hero setActiveTab={setActiveTab} />;
      case "menú":
        return <MenuSection />;
      case "sobre-nosotros":
        return <About setActiveTab={setActiveTab} />;
      case "testimonios":
        return <Testimonials />;
      case "contacto":
        return <Contact />;
      default:
        return <Hero setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className={styles.app}>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main>{renderContent()}</main>
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
