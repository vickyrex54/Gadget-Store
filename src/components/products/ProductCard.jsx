import React from "react";
import "../../styles/product.css";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} className="card-img"/>
      <h3>{product.name}</h3>
      <p>{product.price}</p>
     <Link to="/register"> <button className="card-btn" >Buy Now</button> </Link> 
    </div>
  );
};

export default ProductCard;
