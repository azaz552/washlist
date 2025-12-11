// src/components/WishlistForm.js
import React, { useState } from "react";
import { useWishlist } from "../context/WishlistContext";

const WishlistForm = () => {
  const { addItem } = useWishlist();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Livre");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    addItem({ title, category });
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Titre du livre ou film"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Livre">Livre</option>
        <option value="Film">Film</option>
      </select>
      <button type="submit">Ajouter</button>
    </form>
  );
};

export default WishlistForm;
