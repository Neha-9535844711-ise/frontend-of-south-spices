import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import backgroundVideo from "../assets/spices.mp4";

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* 🎥 Fullscreen Background Video with Pop-up Animation */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: -1
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover"
          }}
        >
          <source src={backgroundVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </motion.div>

      {/* ✨ Overlay Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{
          position: "relative",
          zIndex: 1,
          padding: "2rem",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center"
        }}
      >
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem", color: "#facc15" }}>
          Welcome to Spiciffy
        </h1>
        <Link to="/products">
          <button
            style={{
              backgroundColor: "#facc15",
              color: "#3b0a45",
              border: "none",
              padding: "0.75rem 1.5rem",
              borderRadius: "6px",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "transform 0.2s ease"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.backgroundColor = "#a855f7";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.backgroundColor = "#facc15";
              e.currentTarget.style.color = "#3b0a45";
            }}
          >
            Explore Products
          </button>
        </Link>
      </motion.div>

      {/* 🌟 Why Choose Us Section - Animated & Colored */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        style={{
          position: "relative",
          zIndex: 1,
          marginTop: "3rem",
          padding: "2rem",
          borderRadius: "12px",
          maxWidth: "900px",
          boxShadow: "0 0 20px rgba(0,0,0,0.3)",
          margin: "0 auto",
          backgroundColor: "#3b0a45", // Deep spice purple
          backdropFilter: "blur(4px)"
        }}
      >
        <h2 style={{ color: "#facc15", marginBottom: "1rem" }}>Why Choose Us?</h2>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            fontSize: "1rem",
            lineHeight: "1.6",
            color: "#fff"
          }}
        >
          <li>🌿 100% Natural & Authentic Spices</li>
          <li>🚚 Fast & Reliable Delivery</li>
          <li>💬 Expert Support & Recipes</li>
          <li>🎁 Custom Spice Gift Boxes</li>
        </ul>
      </motion.div>
    </motion.main>
  );
}