import { useEffect, useState } from "react";
import { getProducts } from "./productApi";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then((res) => {
        setProducts(res.data.data); // adjust if your API structure is different
        setLoading(false);
      })
      .catch((err) => {
        console.error("Axios error", err);
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (error) return <p style={{ textAlign: "center" }}>{error}</p>;

  return (
    <div
      style={{
         width: "100vw",               // full viewport width
      minHeight: "100vh", 
       // width: "100%",
        padding: "20px",
        boxSizing: "border-box",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
      }}
    >
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #000",
            padding: "16px",
            backgroundColor: "#fff",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          {/* Product Image */}
          {product.image && (
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "150px",
                height: "150px",
                objectFit: "cover",
                marginBottom: "12px",
              }}
            />
          )}

          <h4
            style={{
              margin: "0 0 8px 0",
              fontSize: "16px",
              fontWeight: "600",
              textAlign: "center",
            }}
          >
            {product.name}
          </h4>

          <p
            style={{
              margin: "0 0 12px 0",
              fontSize: "14px",
              fontWeight: "500",
              textAlign: "center",
            }}
          >
            ₦{product.price}
          </p>

          <button
            style={{
              backgroundColor: "#000",
              color: "#fff",
              border: "none",
              padding: "8px 16px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Buy Now
          </button>
        </div>
      ))}
    </div>
  );
};

export default Products;
