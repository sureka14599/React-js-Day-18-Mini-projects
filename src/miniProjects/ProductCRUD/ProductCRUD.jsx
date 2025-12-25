import { useState } from "react";
import axios from "axios";

const ProductCRUD = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");

  const addProduct = () => {
    const newProduct = { id: Date.now(), name };
    setProducts([...products, newProduct]);
    setName("");
  };

  const updateProduct = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, name: "Updated Product" } : p
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="card">
      <h2>Mini Project 2: Product CRUD App</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Product name"
      />
      <button onClick={addProduct}>Add</button>

      {products.map((p) => (
        <div key={p.id}>
          <span>{p.name}</span>
          <button onClick={() => updateProduct(p.id)}>Update</button>
          <button onClick={() => deleteProduct(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default ProductCRUD;
