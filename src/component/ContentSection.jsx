import React from "react";
import "./ContentSection.css";
import Cards from "./Cards";
import { motion } from "framer-motion";

function ContentSection() {

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { delayChildren: 0.5,staggerChildren: 0.4 }}
  }

  const textVariants = {
    hidden: {opacity: 0, y: 50},
    visible: {opacity: 1, y: 0},
    transition: {duration: 0.5, ease: "ease"}
  }

  const cardVariants = {
    hidden: {opacity: 0},
    visible: {opacity: 1, transition: {delayChildren: 0.3, staggerChildren: 0.2}}
    
  }

  return (
    <section
      className="content-section"
      style={{ backgroundColor: "#f0f0f0", height: "100vh" }}
    >
      <motion.div 
      className="content-content"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3}}
      >
        <div className="content-head">
          <motion.h1 variants={textVariants}>Everything You Need</motion.h1>
          <motion.p variants={textVariants}>Powerful features designed to help you succeed</motion.p>
        </div>
        <motion.div className="content-cards" variants={cardVariants}>
          <Cards />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default ContentSection;
