import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/home";
import Product from "./pages/product";






function App() {


  return (
    <>
      <Routes>

        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

      </Routes>
    </>
  );
}

export default App;
