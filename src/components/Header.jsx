import React from "react";

function Header() {
  return (
    <header>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="logo">RealEstateCo</div>
        <nav>
          <a href="/">Home</a>
          <a href="/listings">Listings</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
