import { Element } from "react-scroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

const App = () => (
  <div className="font-sans scroll-smooth">
    <Navbar />

    <Element name="home">
      <Hero />
    </Element>

    <Element name="features">
      <Features />
    </Element>

    <Element name="testimonials">
      <Testimonials />
    </Element>

    <Element name="contact">
      <Footer />
    </Element>
  </div>
);

export default App;
