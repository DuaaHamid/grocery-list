import { useState } from "react";
import Form from "./Form";
import { nanoid } from "nanoid";
import { ToastContainer, toast } from "react-toastify";
const setLocalStorage = (items) => {
  localStorage.setItem("items", JSON.stringify(items));
};

const defaultList = JSON.parse(localStorage.getItem("items") || "[]");

function App() {
  const [items, setItems] = useState(defaultList);

  //  Add Item
  const addItem = (itemName) => {
    if (!itemName) {
      toast.error("please provide value");
    } else {
      const newItem = {
        name: itemName,
        completed: false,
        id: nanoid(),
      };
      const newItems = [...items, newItem];
      setItems(newItems);
      setLocalStorage(newItems);
      toast.success("item added");
    }
  };

  // Remove Item
  const removeItem = (itemId) => {
    const newItems = items.filter((item) => item.id !== itemId);
    setItems(newItems);
    setLocalStorage(newItems);
    toast.success("item removed");
  };

  //Edit Item
  const editItem = (itemId) => {
    const newItems = items.map((item) => {
      if (item.id === itemId) {
        const newItem = { ...item, completed: !item.completed };
        return newItem;
      } else {
        return item;
      }
    });
    setItems(newItems);
    setLocalStorage(newItems);
  };

  return (
    <section className="section-center">
      <ToastContainer position="top-center" />
      <Form
        items={items}
        addItem={addItem}
        removeItem={removeItem}
        editItem={editItem}
      />
    </section>
  );
}

export default App;
