import React, { useState } from "react";
import ProductList from "./components/ProductList";
import watchImg from "./assets/watch.jpg";

function App() {
  const [products] = useState([
    {
      id: 1,
      name: "iPhone 14",
      price: "₹79,999",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
      description: "Latest Apple smartphone"
    },
    {
      id: 2,
      name: "Nike Shoes",
      price: "₹5,999",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      description: "Comfortable running shoes"
    },
    {
      id: 3,
      name: "Laptop",
      price: "₹55,000",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
      description: "High performance laptop"
    },
    {
      id: 4,
      name: "Headphones",
      price: "₹2,999",
    image: "https://cdn.pixabay.com/photo/2016/11/29/09/08/headphones-1868612_1280.jpg",
      description: "Noise cancelling headphones"
    },
    {
      id: 5,
      name: "Smart Watch",
      price: "₹3,499",
   image: "image: watchImg",
      description: "Track fitness daily"
    }
  ]);

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Product Catalog</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;