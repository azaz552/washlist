// src/context/WishlistContext.js
import React, { createContext, useContext, useState } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([
    { id: 1, title: "Le Petit Prince", category: "Livre", done: false },
    { id: 2, title: "Inception", category: "Film", done: true },
  ]);

  const addItem = (item) => {
    setItems([...items, { ...item, id: Date.now(), done: false }]);
  };

  const toggleDone = (id) => {
    setItems(items.map(i => i.id === id ? { ...i, done: !i.done } : i));
  };

  const removeItem = (id) => {
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <WishlistContext.Provider value={{ items, addItem, toggleDone, removeItem }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
