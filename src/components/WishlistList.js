// src/components/WishlistList.js
import React, { useState } from "react";
import { useWishlist } from "../context/WishlistContext";

const WishlistList = () => {
  const { items, toggleDone, removeItem } = useWishlist();
  const [filter, setFilter] = useState("Tous");

  const filteredItems = filter === "Tous" ? items : items.filter(i => i.category === filter);

  return (
    <div>
      <div style={{ marginBottom: "15px" }}>
        <label>Filtrer par catégorie : </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="Tous">Tous</option>
          <option value="Livre">Livre</option>
          <option value="Film">Film</option>
        </select>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredItems.map(i => (
          <li key={i.id} style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            backgroundColor: i.done ? "#c8e6c9" : "#ffe0b2"
          }}>
            <span style={{ textDecoration: i.done ? "line-through" : "none" }}>
              {i.title} ({i.category})
            </span>
            <div>
              <button onClick={() => toggleDone(i.id)}>
                {i.done ? "À faire" : "Fait"}
              </button>
              <button onClick={() => removeItem(i.id)} style={{ marginLeft: "5px" }}>
                Supprimer
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WishlistList;
