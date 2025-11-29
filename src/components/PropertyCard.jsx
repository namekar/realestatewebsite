import React from "react";

export default function PropertyCard({ title, location, price, image }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "1rem",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      width: "300px",
      textAlign: "left"
    }}>
      <img 
        src={image} 
        alt={title} 
        style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px 8px 0 0" }}
      />
      <h3 style={{ marginTop: "1rem" }}>{title}</h3>
      <p>{location}</p>
      <p style={{ fontWeight: "bold", color: "#0047AB" }}>{price}</p>
    </div>
  );
}



