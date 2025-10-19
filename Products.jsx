import { useState } from "react";
import { motion } from "framer-motion";

// Import spice images
import turmeric from "../assets/turmeric.webp";
import cumin from "../assets/cumin.jpg";
import coriander from "../assets/coriander.webp";
import pepper from "../assets/pepper.jpg";
import cinnamon from "../assets/cinnamon.avif";
import cardamom from "../assets/cardamom.webp";
import cloves from "../assets/cloves.webp";
import fennel from "../assets/FennelSeeds.webp";
import fenugreek from "../assets/fenugreek.jpg";
import mustard from "../assets/mustard.jpg";
import nutmeg from "../assets/nutmeg.jpg";
import starAnise from "../assets/star-anise.webp";

const spices = [
  { name: "Turmeric", image: turmeric, description: "Golden yellow spice with earthy flavor", price: 40 },
  { name: "Cumin", image: cumin, description: "Warm and nutty spice used in curries", price: 35 },
  { name: "Coriander", image: coriander, description: "Citrusy and aromatic seed spice", price: 30 },
  { name: "Pepper", image: pepper, description: "Hot and vibrant red spice", price: 25 },
  { name: "Cinnamon", image: cinnamon, description: "Sweet and woody bark spice", price: 50 },
  { name: "Cardamom", image: cardamom, description: "Fragrant pods with sweet flavor", price: 60 },
  { name: "Cloves", image: cloves, description: "Strong and pungent dried flower buds", price: 45 },
  { name: "Fennel", image: fennel, description: "Sweet and licorice-like seeds", price: 30 },
  { name: "Fenugreek", image: fenugreek, description: "Bitter and nutty seeds used in pickles", price: 20 },
  { name: "Mustard Seeds", image: mustard, description: "Sharp and spicy seeds for tempering", price: 25 },
  { name: "Nutmeg", image: nutmeg, description: "Warm and sweet spice from seed kernel", price: 55 },
  { name: "Star Anise", image: starAnise, description: "Star-shaped spice with licorice flavor", price: 50 },
];

export default function Products() {
  const [cart, setCart] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (spice) => {
    setCart([...cart, spice]);
    setOrderPlaced(false);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
     <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ color: "#facc15" }}>Our Spice Collection</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
        {spices.map((spice, index) => (
          <div key={index} style={{ background: "#4b005c", padding: "1rem", borderRadius: "8px" }}>
            <h2 style={{ color: "#facc15" }}>{spice.name}</h2>
            <img src={spice.image} alt={spice.name} style={{ width: "100%", borderRadius: "6px" }} />
            <p>{spice.description}</p>
            <p>Price: ₹{spice.price}</p>
            <button
              onClick={() => addToCart(spice)}
              style={{
                backgroundColor: "#facc15",
                color: "#4b005c",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "2rem", background: "#2a0033", padding: "1rem", borderRadius: "8px" }}>
        <h2 style={{ color: "#facc15" }}>Cart Summary</h2>
        <p>Total Items: {cart.length}</p>
        <p>Total Price: ₹{total}</p>
        <button
          onClick={() => setOrderPlaced(true)}
          style={{
            backgroundColor: "#facc15",
            color: "#4b005c",
            border: "none",
            padding: "0.5rem 1rem",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Place Order
        </button>
        {orderPlaced && <p style={{ marginTop: "1rem", color: "#facc15" }}>✅ Your order has been placed!</p>}
      </div>
    </motion.main>
  );
}
