import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import ProductSelection from "./ProductSelection";
import AddOnsSelection from "./Add_ons";
import Meals from "./Meals";

export interface Item {
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

const App: React.FC = () => {
  const [selectedItems, setSelectedItems] = useState<Item[]>([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/products"
          element={<ProductSelection selectedItems={selectedItems} setSelectedItems={setSelectedItems} />}
        />
        <Route
          path="/addons"
          element={<AddOnsSelection selectedItems={selectedItems} setSelectedItems={setSelectedItems} />}
        />
        <Route
          path="/meals"
          element={<Meals selectedItems={selectedItems} setSelectedItems={setSelectedItems} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
