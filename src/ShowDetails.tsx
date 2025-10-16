import React from "react";
import "./ShowDetails.css";
import type { Item } from "./App";

interface ShowDetailsProps {
  onClose: () => void;
  items: Item[];
  totalCost: number;
}

const ShowDetails: React.FC<ShowDetailsProps> = ({ onClose, items, totalCost }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>

        <h3 className="details-title">TOTAL COST FOR THE EVENT</h3>
        <h1 className="details-total">${totalCost.toLocaleString()}</h1>

        <table className="details-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Unit Cost</th>
              <th>Quantity</th>
              <th>Total Cost</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>${item.unitCost.toLocaleString()}</td>
                <td>
                  {typeof item.quantity === "number"
                    ? item.quantity
                    : `For ${item.quantity} people`}
                </td>
                <td>${item.totalCost.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ShowDetails;
