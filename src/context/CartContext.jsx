// src/context/CartContext.js
import React, { createContext, useState, useContext } from 'react'

// Création du contexte
const CartContext = createContext()

// Hook personnalisé pour accéder facilement au contexte
export const useCart = () => useContext(CartContext)

// Provider du panier
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])

  // Ajouter un produit au panier
  const addToCart = (product) => {
    setCartItems((prevItems) => [...prevItems, product])
  }

  // Vider le panier
  const clearCart = () => {
    setCartItems([])
  }

  return (
    <CartContext.Provider value={{ cartItems, addToCart, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}
