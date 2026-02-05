import { useState } from "react";
const SingleItem = ({ item, removeItem, editItem }) => {
  return (
    <div className="single-item">
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => editItem(item.id)}
      />
      <p
        style={{
          textDecoration: item.completed && "line-through",
          textTransform: item.completed && "capitalize",
        }}
      >
        {item.name}
      </p>
      <button className="delete-btn" onClick={() => removeItem(item.id)}>
        delete
      </button>
    </div>
  );
};

export default SingleItem;
