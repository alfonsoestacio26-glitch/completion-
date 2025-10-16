import React, { useState, useEffect } from "react";
import "./ProductSelection.css";
import { Link } from "react-router-dom";
import ShowDetails from "./ShowDetails";
import type { Item } from "./App";

type RoomType = {
  id: number;
  name: string;
  capacity: number;
  price: number;
  image: string;
};

const rooms: RoomType[] = [
  { id: 1, name: "Conference Room", capacity: 15, price: 1500, image: "/image/conference.jpeg" },
  { id: 2, name: "Auditorium Hall", capacity: 200, price: 5500, image: "/image/auditorium.jpeg" },
  { id: 3, name: "Presentation Room", capacity: 50, price: 3500, image: "/image/presentation.jpg" },
  { id: 4, name: "Large Meeting Room", capacity: 10, price: 1000, image: "/image/large_room.jpeg" },
  { id: 5, name: "Small Meeting Room", capacity: 5, price: 800, image: "/image/small_room.jpg" },
];

interface ProductSelectionProps {
  selectedItems: Item[];
  setSelectedItems: React.Dispatch<React.SetStateAction<Item[]>>;
}

const ProductSelection: React.FC<ProductSelectionProps> = ({ selectedItems, setSelectedItems }) => {
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [showDetails, setShowDetails] = useState(false);


  useEffect(() => {
    const savedVenues = selectedItems.filter(i =>
      rooms.some(r => i.name.includes(r.name))
    );

    if (savedVenues.length > 0) {
      const restored: Record<number, number> = {};
      savedVenues.forEach(item => {
        const match = rooms.find(r => item.name.includes(r.name));
        if (match) restored[match.id] = item.quantity;
      });
      setQuantities(restored);
    }
  }, []);

  
  const handleChange = (id: number, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };


  useEffect(() => {
    const venueItems: Item[] = rooms
      .filter(room => (quantities[room.id] || 0) > 0)
      .map(room => ({
        name: `${room.name} (Capacity: ${room.capacity})`,
        unitCost: room.price,
        quantity: quantities[room.id],
        totalCost: room.price * (quantities[room.id] || 0),
      }));


    setSelectedItems(prev => {
      const filtered = prev.filter(i => !rooms.some(r => i.name.includes(r.name)));
      return [...filtered, ...venueItems];
    });
  }, [quantities]);

  const totalCost = selectedItems.reduce((sum, item) => sum + item.totalCost, 0);

  return (
    <div className="page-container">
      {/* Header */}
      <header className="header">
        <div className="logo">Alfonso's Conference Planner</div>
        <nav className="nav">
          <Link to="/products" className="active">Venue</Link>
          <Link to="/addons">Add-ons</Link>
          <Link to="/meals">Meals</Link>
          <button className="show-details" onClick={() => setShowDetails(true)}>
            Show Details
          </button>
        </nav>
      </header>

      {/* Main Section */}
      <main className="main-section">
        <h2 className="section-title">Venue Room Selection</h2>
        <div className="rooms-grid">
          {rooms.map(room => (
            <div key={room.id} className="room-card">
              <img src={room.image} alt={room.name} />
              <div className="room-details">
                <h3>{room.name}</h3>
                <p>(Capacity: {room.capacity})</p>
                <p className="price">${room.price.toLocaleString()}</p>
                <div className="quantity-controls">
                  <button onClick={() => handleChange(room.id, -1)}>-</button>
                  <span>{quantities[room.id] || 0}</span>
                  <button onClick={() => handleChange(room.id, 1)}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="total-cost">Total Cost: ${totalCost.toLocaleString()}</div>
      </main>

      {/* Show Details Modal */}
      {showDetails && (
        <ShowDetails
          onClose={() => setShowDetails(false)}
          items={selectedItems}
          totalCost={totalCost}
        />
      )}
    </div>
  );
};

export default ProductSelection;
