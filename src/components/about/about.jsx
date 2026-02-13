import React, { useState } from "react";
import { Link } from "react-router-dom"; // <-- import Link

const About = () => {
  const [imageLoaded, setImageLoaded] = useState(true);

  return (
    <div
      className="about-page"
      style={{
        backgroundColor: imageLoaded ? "transparent" : "black",
        backgroundImage: imageLoaded
          ? "url('/path-to-your-image.jpg')" // replace with your image path
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        width: "96vw",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        padding: "20px",
      }}
    >
      {/* Hidden img to detect loading errors */}
      <img
        src="/path-to-your-image.jpg"
        alt="Background"
        style={{ display: "none" }}
        onError={() => setImageLoaded(false)}
      />

      <h1>Welcome to GadgetStore</h1>
      <p>Your one-stop shop for all gadgets</p>

      {/* Link styled as a button */}
      <Link
        to="/products"
        style={{
          padding: "0.8rem 2rem",
          background: "white",
          color: "black",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          textDecoration: "none",
          marginTop: "1rem",
        }}
      >
        Shop Now
      </Link>
    </div>
  );
};

export default About;
