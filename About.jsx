import { motion } from "framer-motion";

export default function About() {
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
        About Spiciffy
      </h1>
      <p style={{ fontSize: "1.2rem", maxWidth: "800px", marginBottom: "2rem" }}>
        Spiciffy is more than a spice brand — it's a celebration of flavor, culture, and craftsmanship. We are dedicated to sourcing the finest spices from around the globe and delivering them with integrity, transparency, and passion.
      </p>

      {/* Mission Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>🌍 Our Mission</h2>
        <p>
          To enrich kitchens and communities by providing ethically sourced, premium-quality spices that inspire culinary creativity and promote sustainable farming practices.
        </p>
      </section>

      {/* Vision Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>🔭 Our Vision</h2>
        <p>
          To become a global leader in spice innovation, bridging tradition and modernity while empowering farmers and delighting customers with unforgettable flavors.
        </p>
      </section>

      {/* Values Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>💡 Our Values</h2>
        <ul style={{ listStyle: "none", padding: 0, fontSize: "1rem", lineHeight: "1.6" }}>
          <li>✅ Purity & Authenticity</li>
          <li>🌱 Sustainability & Fair Trade</li>
          <li>🤝 Transparency & Trust</li>
          <li>🎨 Innovation & Creativity</li>
          <li>👨‍👩‍👧‍👦 Community & Collaboration</li>
        </ul>
      </section>

      {/* Team Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>👥 Meet Our Team</h2>
        <p>
          Our team includes spice sommeliers, culinary consultants, agronomists, and logistics experts — all united by a shared love for flavor and excellence. From farm to shelf, we ensure every step reflects our commitment to quality.
        </p>
      </section>

      {/* Quality Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>🧪 Quality Commitment</h2>
        <p>
          Every spice we deliver is lab-tested, hand-sorted, and packaged with care. We adhere to international food safety standards and continuously innovate to exceed expectations.
        </p>
      </section>

      {/* History Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>📜 Our Journey</h2>
        <p>
          Founded in 2020, Spiciffy began as a small collective of spice enthusiasts. Today, we serve thousands of customers across continents, staying true to our roots while embracing the future of flavor.
        </p>
      </section>
    </motion.main>
  );
}

// 🔧 Section Styles
const sectionStyle = {
  backgroundColor: "#8A039C",
  padding: "2rem",
  borderRadius: "12px",
  boxShadow: "0 0 15px rgba(0,0,0,0.2)",
  marginBottom: "2rem",
  maxWidth: "900px",
  textAlign: "left"
};

const sectionTitle = {
  color: "#facc15",
  fontSize: "1.5rem",
  marginBottom: "1rem"
};