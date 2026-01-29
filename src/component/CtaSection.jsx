import React, { useRef } from "react";
import "./CtaSection.css";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

function CtaSection() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 0.6]);

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 120 },
    },
  };

  return (
    <section className="main-cta-section">
      <motion.div 
      className="cta-section"
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      style={{ scale: scale, opacity: opacity }}
      >

      <div className="cta-content">
        <motion.h1 variants={textVariants}>Ready to Get Started?</motion.h1>
        <motion.p variants={textVariants}>
          Join thousands of satisfied users who are already building amazing
          things.
        </motion.p>
      </div>
      <div className="cta-buttons">
        <motion.button
          className="cta-button1"
          variants={buttonVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Start Free Trial <FaArrowRight className="cta-arrow-icon" />
        </motion.button>
        <motion.button
          className="cta-button2"
          variants={buttonVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Contact Sales
        </motion.button>
      </div>
      </motion.div>
    </section>
  );
}

export default CtaSection;
