import React from "react";
import PropertyCard from "../components/PropertyCard";

const properties = [
  { id: 1, title: "Modern Apartment", location: "New York, NY", price: "$1,200,000", image: "https://via.placeholder.com/400x300" },
  { id: 2, title: "Cozy House", location: "Los Angeles, CA", price: "$980,000", image: "https://via.placeholder.com/400x300" },
  { id: 3, title: "Luxury Villa", location: "Miami, FL", price: "$2,500,000", image: "https://via.placeholder.com/400x300" }
];

function Home() {
  return (
    <div className="container">
      <h1>Featured Properties</h1>
      <div className="properties-grid">
        {properties.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>
    </div>
  );
}

export default Home;
