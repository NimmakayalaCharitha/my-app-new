import React from "react";

function ProductCard({ product }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "15px",
      textAlign: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <img 
        src={product.image} 
        alt={product.name} 
        style={{ 
          width: "100%", 
          height: "180px", 
          objectFit: "cover", 
          borderRadius: "8px"
        }} 
      />
      <h3>{product.name}</h3>
      <p>{product.price}</p>
      <p>{product.description}</p>
    </div>
  );
}

export default ProductCard;