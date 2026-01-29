import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./HeroSection.css";
import { FaArrowRight } from "react-icons/fa";

function HeroSection() {
  const { scrollY } = useScroll();

  const scaleValue = useTransform(scrollY, [0, 900], [1, 0.3]);
  const yValue = useTransform(scrollY, [0, 900], [0, 200]);
  const opacityValue = useTransform(scrollY, [0, 900], [1, -1]);

  return (
    <motion.section
      className="hero-section"
      style={{
        scale: scaleValue,
        y: yValue,
        opacity: opacityValue,
      }}
    >
      <div className="hero-content">
        <motion.h1
          className="hero-header"
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          Build Something Amazing
        </motion.h1>
        <motion.div
          className="hero-sub-content"
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        >
          <p className="hero-description">
            Transform your ideas into reality with our cutting-edge
            platform.Fast,reliable, and built for the modern web.
          </p>
        </motion.div>
        <motion.div
          className="hero-buttons"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
        >
          <button className="hero-button1">
            Get Started <FaArrowRight className="hero-arrow-icon" />
          </button>
          <button className="hero-button2">Learn More</button>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default HeroSection;
