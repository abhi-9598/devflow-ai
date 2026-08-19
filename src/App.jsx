import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import ProductDemo from "./components/ProductDemo";
import CTA from "./components/CAT";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features/>
        <ProductDemo/>
        <CTA/>
      </main>
      <Footer/>
    </>
  );
}

export default App;