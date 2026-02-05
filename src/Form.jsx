import { useState } from "react";
import Items from "./Items";

const Form = ({ items, addItem, removeItem, editItem }) => {
  const [newItem, setNewItem] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setNewItem("");
  };
  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Grocery List</h2>
      <div className="form-control">
        <input
          type="text"
          className="form-control"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button type="submit" className="btn" onClick={() => addItem(newItem)}>
          Add
        </button>
      </div>
      <Items items={items} removeItem={removeItem} editItem={editItem} />
    </form>
  );
};

export default Form;
