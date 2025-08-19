import React from "react";
import Navbar from "./components/Navabr/Navbar";
import Home from "./pages/Home/Home";
import { Route, Routes } from "react-router-dom";
import Products from "./pages/Products/Products";
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import ItemCategory from "./pages/ItemCategory/ItemCategory";
import Categories from "./components/Categories/Categories";
import Cart from "./pages/Cart/Cart";
import Login from "./components/Login/Login";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/category/:category" element={<ItemCategory />} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/login" element={<Login/>}/>
      </Routes>
    </>
  );
}

export default App;
