import React from "react";

function Footer() {
  return (
    <footer>
      <div className="container">
        &copy; {new Date().getFullYear()} RealEstateCo. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
