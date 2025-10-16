import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Meals.css";
import ShowDetails from "./ShowDetails";
import type { Item } from "./App";

type Meal = {
  id: number;
  name: string;
  price: number;
};

const meals: Meal[] = [
  { id: 1, name: "Breakfast", price: 50 },
  { id: 2, name: "Lunch", price: 65 },
  { id: 3, name: "High Tea", price: 25 },
  { id: 4, name: "Dinner", price: 70 },
];

interface MealsProps {
  selectedItems: Item[];
  setSelectedItems: React.Dispatch<React.SetStateAction<Item[]>>;
}

const Meals: React.FC<MealsProps> = ({ selectedItems, setSelectedItems }) => {
  const [selectedMeals, setSelectedMeals] = useState<number[]>([]);
  const [peopleCount, setPeopleCount] = useState<number>(0);
  const [showDetails, setShowDetails] = useState(false);

  // ✅ Restore saved meal selections & people count from global state
  useEffect(() => {
    const savedMeals = selectedItems.filter(i =>
      meals.some(m => m.name === i.name)
    );

    if (savedMeals.length > 0) {
      setSelectedMeals(savedMeals.map(i => meals.find(m => m.name === i.name)!.id));
      setPeopleCount(savedMeals[0].quantity); // all meals share same people count
    }
  }, []);

  const toggleMeal = (id: number) => {
    setSelectedMeals(prev =>
      prev.includes(id) ? prev.filter(mealId => mealId !== id) : [...prev, id]
    );
  };

  const totalCost = selectedMeals.reduce((sum, id) => {
    const meal = meals.find(m => m.id === id);
    return sum + (meal ? meal.price * peopleCount : 0);
  }, 0);

  // ✅ Sync with global summary
  useEffect(() => {
    const mealItems: Item[] = selectedMeals.map(id => {
      const meal = meals.find(m => m.id === id)!;
      return {
        name: meal.name,
        unitCost: meal.price,
        quantity: peopleCount,
        totalCost: meal.price * peopleCount,
      };
    });

    // Replace only meal-related entries
    setSelectedItems(prev => {
      const filtered = prev.filter(i => !meals.some(m => m.name === i.name));
      return [...filtered, ...mealItems];
    });
  }, [selectedMeals, peopleCount]);

  const grandTotal = selectedItems.reduce((sum, item) => sum + item.totalCost, 0);

  return (
    <div className="page-container">
      {/* Header */}
      <header className="header">
        <div className="logo">Alfonso's Conference Planner</div>
        <nav className="nav">
          <Link to="/products">Venue</Link>
          <Link to="/addons">Add-ons</Link>
          <Link to="/meals" className="active">Meals</Link>
          <button className="show-btn" onClick={() => setShowDetails(true)}>
            Show Details
          </button>
        </nav>
      </header>

      {/* Main Section */}
      <main className="main-section">
        <h2 className="section-title">Meals Selection</h2>

        <div className="people-input">
          <label>Number of People:</label>
          <input
            type="number"
            value={peopleCount}
            min={1}
            onChange={e => setPeopleCount(parseInt(e.target.value) || 0)}
          />
        </div>

        <div className="meals-options">
          {meals.map(meal => (
            <div key={meal.id} className="meal-option">
              <label>
                <input
                  type="checkbox"
                  checked={selectedMeals.includes(meal.id)}
                  onChange={() => toggleMeal(meal.id)}
                />
                {meal.name}
              </label>
              <p>${meal.price} per person</p>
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
          totalCost={grandTotal}
        />
      )}
    </div>
  );
};

export default Meals;
