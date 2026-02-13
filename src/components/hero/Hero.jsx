import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "60vh",
      background: "url('https://via.placeholder.com/1200x400') center/cover no-repeat",
      color: "#fff",
      textAlign: "center"
    }}>
      <h1 style={{ color: "#161414" }}>Discover the Latest Gadgets</h1>
      <p style={{ color: "#161414" }}>Experience technology like never before</p>
      <button style={{
        padding: "0.8rem 2rem",
        background: "black",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "1rem"
      }}><Link to="/register" style={{ color: "white", textDecoration: "none" }}>Shop Now</Link></button>
    </section>
  );
};

export default Hero;
