import React from "react";
import "./FooterSection.css";
import { motion } from "framer-motion";

function Footer() {
  const footerData = [
    {
      title: "Product",
      links: ["Features", "Pricing", "Security", "Roadmap"],
    },
    {
      title: "Company",
      links: ["About", "Blog", "Careers", "Press"],
    },
    {
      title: "Resources",
      links: ["Documentation", "Help Center", "Community", "Contact"],
    },
    {
      title: "Legal",
      links: ["Privacy", "Terms", "Cookie Policy", "Licenses"],
    },
  ];

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Brand.</h2>
          <p>Building the future, one pixel at a time.</p>
        </div>

        <div className="footer-links">
          {footerData.map((column, index) => (
            <div key={index} className="footer-column">
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link, i) => (
                  <li key={i}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: "#3b82f6" }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Your Company. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
