import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user"); // clear user data
    navigate("/"); // redirect to home
  };

  return (
    <nav
      style={{
        width: "100%",
        backgroundColor: "#111",
        color: "#fff",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxSizing: "border-box",
      }}
    >
      <h1 style={{ margin: 0 }}>GadgetStore</h1>

      <ul
        style={{
          display: "flex",
          gap: "1.5rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
          alignItems: "center",
        }}
      >
        <li>
          <Link to="/" style={linkStyle}>
            HOME
          </Link>
        </li>

        {user && (
          <li>
            <Link to="/products" style={linkStyle}>
              PRODUCTS
            </Link>
          </li>
        )}

        {user && (
          <li>
            <Link to="/users" style={linkStyle}>
              USERS
            </Link>
          </li>
        )}

        {!user && (
          <li>
            <Link to="/register" style={linkStyle}>
              REGISTER
            </Link>
          </li>
        )}

        {user && (
          <li>
            <Link
              to="/"
              onClick={logout}
              style={{
                backgroundColor: "#fff",
                color: "#111",
                padding: "6px 12px",
                borderRadius: "5px",
                cursor: "pointer",
                textDecoration: "none",
                fontWeight: "500",
              }}
            >
              Logout
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: "500",
};

export default Navbar;
