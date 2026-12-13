import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import OurProducts from "./pages/OurProducts";
import About from "./pages/About";
import Services from "./pages/Services";
import PetGrooming from "./pages/PetGrooming";
import PetBoarding from "./pages/PetBoarding";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ui/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<OurProducts />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/grooming" element={<PetGrooming />} />
        <Route path="/boarding" element={<PetBoarding />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
    </>
    
  )
}
export default App
