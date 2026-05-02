import React, { useState } from "react";

function ListComponent({ initialItems }) {
  const [items, setItems] = useState(initialItems);
  const [newItem, setNewItem] = useState("");

  const addItem = () => {
    if (newItem.trim() === "") {

      alert("Please enter an item.");
      return;
    }

    setItems([...items, newItem]);
    setNewItem("");
  };

  const removeItem = (index) => {
    
    const updatedItems = items.filter((item, i) => i !== index);
    setItems(updatedItems);
  };

  return (
    <div className="card">
      <h2>Item List</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter item"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />

        <button onClick={addItem}>Add Item</button>
      </div>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button className="remove-btn" onClick={() => removeItem(index)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListComponent;