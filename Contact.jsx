import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Contact() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
    setSubmitted(true);
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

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
        Contact Us
      </h1>
      <p style={{ fontSize: "1.2rem", maxWidth: "800px", marginBottom: "2rem" }}>
        Whether you're a home chef, a restaurant owner, or a spice enthusiast, we're here to help. Reach out to us for inquiries, bulk orders, collaborations, or just to say hello.
      </p>

      {/* 💬 Left–Right Layout */}
      <div style={sideBySide}>
        {/* Left: Contact Info */}
        <div style={infoBox}>
          <h2 style={sectionTitle}>📍 Office Address</h2>
          <p>Spiciffy Pvt. Ltd.<br />#42, Flavor Street, Bengaluru, KA 560076, India</p>

          <h2 style={sectionTitle}>📞 Phone</h2>
          <p>+91 98765 43210 (Mon–Sat, 9am–6pm IST)</p>

          <h2 style={sectionTitle}>📧 Email</h2>
          <p>support@spiciffy.com</p>

          <h2 style={sectionTitle}>🌐 Social Media</h2>
          <p>
            Instagram: @spiciffy<br />
            Facebook: /spiciffy<br />
            LinkedIn: Spiciffy Pvt. Ltd.
          </p>

          <h2 style={sectionTitle}>🕒 Business Hours</h2>
          <p>
            Monday to Saturday: 9:00 AM – 6:00 PM IST<br />
            Sunday: Closed
          </p>
        </div>

        {/* Right: Contact Form */}
        <form style={formStyle} onSubmit={handleSubmit}>
          <h2 style={sectionTitle}>✉️ Send Us a Message</h2>
          <input type="text" placeholder="Your Name" required style={inputStyle} />
          <input type="email" placeholder="Your Email" required style={inputStyle} />
          <input type="text" placeholder="Subject" required style={inputStyle} />
          <textarea placeholder="Your Message" rows="5" required style={textareaStyle}></textarea>
          <button type="submit" style={buttonStyle}>
            Submit
          </button>
          {submitted && (
            <p style={{ marginTop: "1rem", color: "#facc15", fontWeight: "bold" }}>
              ✅ Submitted! Redirecting to home...
            </p>
          )}
        </form>
      </div>
    </motion.main>
  );
}

// 🔧 Styles
const sectionTitle = {
  color: "#facc15",
  fontSize: "1.5rem",
  marginBottom: "0.5rem"
};

const sideBySide = {
  display: "flex",
  flexWrap: "wrap",
  gap: "2rem",
  justifyContent: "center",
  alignItems: "flex-start",
  width: "100%",
  maxWidth: "1400px"
};

const infoBox = {
  backgroundColor: "#8A039C",
  padding: "2rem",
  borderRadius: "12px",
  boxShadow: "0 0 15px rgba(0,0,0,0.2)",
  marginBottom: "2rem",
  flex: "1 1 400px",
  minWidth: "300px",
  textAlign: "left"
};

const formStyle = {
  backgroundColor: "#8A039C",
  padding: "2rem",
  borderRadius: "12px",
  boxShadow: "0 0 15px rgba(0,0,0,0.2)",
  marginBottom: "2rem",
  flex: "1 1 400px",
  minWidth: "300px",
  display: "flex",
  flexDirection: "column",
  gap: "1rem"
};

const inputStyle = {
  padding: "0.75rem",
  borderRadius: "6px",
  border: "none",
  fontSize: "1rem"
};

const textareaStyle = {
  padding: "0.75rem",
  borderRadius: "6px",
  border: "none",
  fontSize: "1rem",
  resize: "vertical"
};

const buttonStyle = {
  backgroundColor: "#facc15",
  color: "#4b005c",
  border: "none",
  padding: "0.75rem 1.5rem",
  borderRadius: "6px",
  fontSize: "1rem",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "transform 0.2s ease"
};