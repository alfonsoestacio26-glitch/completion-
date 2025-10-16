import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Add_ons.css";
import ShowDetails from "./ShowDetails";
import type { Item } from "./App";

type AddOn = {
  id: number;
  name: string;
  price: number;
  image: string;
};

const items: AddOn[] = [
  { id: 1, name: "Projectors", price: 200, image: "/image/projector.jpg" },
  { id: 2, name: "Speakers", price: 35, image: "/image/speaker.jpg" },
  { id: 3, name: "Microphones", price: 45, image: "/image/microphone.jpg" },
  { id: 4, name: "Whiteboards", price: 80, image: "/image/whiteboard.jpg" },
  { id: 5, name: "Signage", price: 80, image: "/image/signage.jpg" },
];

interface AddOnsProps {
  selectedItems: Item[];
  setSelectedItems: React.Dispatch<React.SetStateAction<Item[]>>;
}

const AddOnsSelection: React.FC<AddOnsProps> = ({
  selectedItems,
  setSelectedItems,
}) => {
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [showDetails, setShowDetails] = useState(false);

  // ✅ Restore saved add-on selections when page loads
  useEffect(() => {
    const savedAddOns = selectedItems.filter((i) =>
      items.some((a) => a.name === i.name)
    );

    if (savedAddOns.length > 0) {
      const restored: Record<number, number> = {};
      savedAddOns.forEach((item) => {
        const match = items.find((a) => a.name === item.name);
        if (match) restored[match.id] = item.quantity;
      });
      setQuantities(restored);
    }
  }, []);

  const increment = (id: number) =>
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));

  const decrement = (id: number) =>
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0),
    }));

  // 🧩 Sync local add-ons with global selectedItems
  useEffect(() => {
    const addOnItems: Item[] = items
      .filter((item) => (quantities[item.id] || 0) > 0)
      .map((item) => ({
        name: item.name,
        unitCost: item.price,
        quantity: quantities[item.id],
        totalCost: item.price * (quantities[item.id] || 0),
      }));

    // Replace only add-on section in global summary
    setSelectedItems((prev) => {
      const filtered = prev.filter((i) => !items.some((a) => a.name === i.name));
      return [...filtered, ...addOnItems];
    });
  }, [quantities]);

  //  Show only Add-ons total (exclude Product Selection)
  const totalCost = selectedItems
    .filter((i) => items.some((a) => a.name === i.name))
    .reduce((sum, i) => sum + i.totalCost, 0);

  return (
    <div className="page-container">
      {/* Header */}
      <header className="header">
        <div className="logo">Alfonso's Conference Planner</div>
        <nav className="nav">
          <Link to="/products">Venue</Link>
          <Link to="/addons" className="active">
            Add-ons
          </Link>
          <Link to="/meals">Meals</Link>
          <button className="show-btn" onClick={() => setShowDetails(true)}>
            Show Details
          </button>
        </nav>
      </header>

      {/* Main Section */}
      <main className="main-section">
        <h2 className="section-title">Add-ons Selection</h2>

        <div className="rooms-grid">
          {items.map((item) => (
            <div key={item.id} className="room-card">
              <img src={item.image} alt={item.name} />
              <div className="room-details">
                <h3>{item.name}</h3>
                <p>${item.price}</p>
                <div className="quantity-controls">
                  <button onClick={() => decrement(item.id)}>-</button>
                  <span>{quantities[item.id] || 0}</span>
                  <button onClick={() => increment(item.id)}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ This total now shows only add-ons */}
        <div className="total-cost">
          Total Cost: ${totalCost.toLocaleString()}
        </div>
      </main>

      {/* Show Details Modal */}
      {showDetails && (
        <ShowDetails
          onClose={() => setShowDetails(false)}
          items={selectedItems.filter((i) =>
            items.some((a) => a.name === i.name)
          )}
          totalCost={totalCost}
        />
      )}
    </div>
  );
};

export default AddOnsSelection;
