import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Services() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        backgroundColor: "#4b005c",
        color: "#ffffff",
        padding: "2rem",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center"
      }}
    >
      <h1 style={{ fontSize: "3rem", color: "#facc15", marginBottom: "1rem" }}>
        Our Services
      </h1>
      <p style={{ fontSize: "1.2rem", maxWidth: "800px", marginBottom: "2rem" }}>
        At Spiciffy, we offer a full spectrum of spice-related services designed to elevate your culinary experience and support your business needs. From sourcing to customization, our team delivers excellence with every grain.
      </p>

      {/* Service Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          width: "100%",
          maxWidth: "1000px"
        }}
      >
        {/* Service 1 */}
        <div style={cardStyle}>
          <h2 style={cardTitle}>🌿 Premium Spice Sourcing</h2>
          <p>
            We partner with trusted farms and cooperatives to source 100% natural, non-GMO, and ethically harvested spices from around the world.
          </p>
        </div>

        {/* Service 2 */}
        <div style={cardStyle}>
          <h2 style={cardTitle}>🧪 Quality Assurance & Lab Testing</h2>
          <p>
            Every batch undergoes rigorous lab testing for purity, freshness, and compliance with international food safety standards.
          </p>
        </div>

        {/* Service 3 */}
        <div style={cardStyle}>
          <h2 style={cardTitle}>🎁 Custom Spice Packaging</h2>
          <p>
            We offer private labeling, custom blends, and gift packaging for retailers, restaurants, and events — tailored to your brand.
          </p>
        </div>

        {/* Service 4 */}
        <div style={cardStyle}>
          <h2 style={cardTitle}>📦 Bulk & Wholesale Supply</h2>
          <p>
            Reliable bulk delivery for hotels, food manufacturers, and distributors with flexible quantities and competitive pricing.
          </p>
        </div>

        {/* Service 5 */}
        <div style={cardStyle}>
          <h2 style={cardTitle}>👨‍🍳 Culinary Consulting</h2>
          <p>
            Our chefs and spice experts help you craft signature blends, optimize flavor profiles, and develop spice-forward menus.
          </p>
        </div>

        {/* Service 6 */}
        <div style={cardStyle}>
          <h2 style={cardTitle}>🌐 Global Export Services</h2>
          <p>
            We handle international logistics, documentation, and compliance to deliver spices to your doorstep — anywhere in the world.
          </p>
        </div>
      </div>

      {/* CTA */}
      <Link to="/contact">
        <button
          style={{
            marginTop: "3rem",
            backgroundColor: "#facc15",
            color: "#4b005c",
            border: "none",
            padding: "0.75rem 1.5rem",
            borderRadius: "6px",
            fontSize: "1rem",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "transform 0.2s ease"
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Get in Touch
        </button>
      </Link>
    </motion.main>
  );
}

// 🔧 Card Styles
const cardStyle = {
  backgroundColor: "#8A039C",
  padding: "1.5rem",
  borderRadius: "12px",
  boxShadow: "0 0 15px rgba(0,0,0,0.2)",
  textAlign: "left"
};

const cardTitle = {
  color: "#facc15",
  fontSize: "1.25rem",
  marginBottom: "0.5rem"
};