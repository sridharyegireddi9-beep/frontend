import React, { useEffect, useState } from "react";

const Products = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Backend API URL
  const API_URL = "https://backend-studentdt-3.onrender.com/";

  useEffect(() => { 
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(API_URL);

      const data = await response.json();

      setItems(data);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching products:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="page">
      <h1>Products</h1>

      <div className="product-container">
        {items.map((item) => (
          <div className="card" key={item._id}>
            <img src={item.image} alt={item.title} />

            <h3>{item.title}</h3>

            <p>₹{item.price}</p>

            <button>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;