import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/hero/Hero";
import ProductGrid from "./components/products/productGrid";
import  Products from "./components/products/products";
import SimpleForm from "./components/contanct/Contanct";
import About from "./components/about/about";
import Users from "./components/users/users";

function App() {
  return (
    <>
       <Navbar /> 

      <Routes>
        
        {/* Home page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <ProductGrid />
            </>
          }
        />

        {/* Customer form page */}
        <Route path="/register" element={<SimpleForm />} />


       {/* Products page */}
        <Route path="/products" element={<Products />} />

        
        {/* About page */}
        <Route path="/about" element={<About />} />


         {/* Users page */}
        <Route path="/users" element={<Users />} />

      </Routes>

    
    </>
  );
}

export default App;
