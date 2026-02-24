 import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import profileImage from "./images/profile.png";

function App() {

  const personName = "Alan Azhakan";
  const description = "Aspiring React developer learning how to build powerful and beautiful web applications.";

  // Sigma Gradient Background
  const pageStyle = {
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    height: "100vh"
  };

  // Card Styling
  const cardStyle = {
    border: "2px solid #00c6ff",
    padding: "25px",
    backgroundColor: "#ffffff",
    borderRadius: "15px",
    width: "24rem"
  };

  return (
    <div style={pageStyle} className="d-flex justify-content-center align-items-center">

      <div style={cardStyle} className="text-center shadow-lg">

        {/* Internal Image (Your Profile) */}
        <img
          src={profileImage}
          alt="Profile"
          className="img-fluid mb-3"
          style={{
            width: "160px",
            borderRadius: "50%",
            border: "4px solid #0d6efd"
          }}
        />

        <h2 className="mb-3 fw-bold">{personName}</h2>

        <p className="text-muted">
          {description}
        </p>

        {/* External Image (Below Description) */}
        <img
          src="https://reactjs.org/logo-og.png"
          alt="React Logo"
          className="img-fluid mt-3"
          style={{ width: "140px" }}
        />

      </div>

    </div>
  );
}

export default App;
