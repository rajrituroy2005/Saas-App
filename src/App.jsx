import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoFlow from "./components/LogoFlow";
import ScrollText from "./components/ScrollText";
import Features from "./components/Features";
import Footer from "./components/Footer";
import FloatingShowcase from "./components/FloatingShowcase";
import ScrollShowcase from "./components/ScrollShowcase";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <LogoFlow />
      <FloatingShowcase />
      <ScrollShowcase />
      <Features />
      <Footer />

    </>
  );
};

export default App;
