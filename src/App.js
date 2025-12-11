// src/App.js
import React from "react";
import { WishlistProvider } from "./context/WishlistContext";
import WishlistForm from "./components/WishlistForm";
import WishlistList from "./components/WishlistList";
import "./App.css";

function App() {
  return (
    <WishlistProvider>
      <div style={{ maxWidth: "700px", margin: "50px auto", padding: "20px" }}>
        <h1 style={{ textAlign: "center", color: "#6a1b9a" }}>Ma Wishlist</h1>
        <WishlistForm />
        <WishlistList />
      </div>
    </WishlistProvider>
  );
}

export default App;
