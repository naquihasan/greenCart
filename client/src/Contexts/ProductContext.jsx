import React, { createContext, useState, useEffect } from "react";
import { food_list } from "../assets/food_list";

// Create context with default value
export const ProductContext = createContext({ food_list: [] });

// Generate default cart
const getDefaultCart = () => {
  let cart = {};
  food_list.forEach((item) => {
    cart[item.id] = 0;
  });
  return cart;
};

const ProductContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : getDefaultCart();
  });

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add to cart
  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  // Remove from cart (single or all)
  const removeFromCart = (itemId, removeAll = false) => {
    setCartItems((prev) => {
      const updatedCart = { ...prev };
      if (removeAll) {
        updatedCart[itemId] = 0;
      } else if (updatedCart[itemId] > 0) {
        updatedCart[itemId] -= 1;
      }
      return updatedCart;
    });
  };

  // Calculate total cart amount
  // const getTotalCartAmount = () => {
  //   return Object.keys(cartItems).reduce((total, itemId) => {
  //     const product = food_list.find((p) => p.id === Number(itemId));
  //     return total + (product ? product.price * cartItems[itemId] : 0);
  //   }, 0);
  // };

  // Calculate total cart amount
  const getTotalCartAmount = () => {
  return Object.keys(cartItems).reduce((total, itemId) => {
    const product = food_list.find((p) => p._id === itemId); // ✅ compare _id as string
    return total + (product ? product.price * cartItems[itemId] : 0);
  }, 0);
};




  // Total items count
  const getTotalCartItems = () =>
    Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);

  return (
    <ProductContext.Provider
      value={{
        food_list,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        getTotalCartItems,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductContextProvider;
