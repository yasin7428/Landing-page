
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaRegCircle, FaSquare } from "react-icons/fa";
import { BsTriangle } from "react-icons/bs";

const shapes = [
  {
    id: 1,
    Icon: FaRegCircle,
    size: 300,
    color: "rgba(100, 200, 255, 0.3)",
    top: "10%",
    left: "15%",
    animate: {
      y: [0, -40, 0],
      rotate: 360,
    },
    duration: 12,
  },
  {
    id: 2,
    Icon: BsTriangle,
    size: 200,
    color: "rgba(255, 100, 100, 0.2)", 
    top: "60%",
    left: "80%",
    animate: {
      x: [0, 50, 0], 
      rotate: -360,
    },
    duration: 15,
  },
  {
    id: 3,
    Icon: FaSquare,
    size: 200,
    color: "rgba(255, 255, 100, 0.2)", 
    top: "30%",
    left: "60%",
    animate: {
      scale: [0, 1.2, 0],
      rotate: 360,
    },
    duration: 10,
  },
];

const BackgroundCanvas = () => {
  const { scrollY } = useScroll();

  const ySlow = useTransform(scrollY, [0, 1000], [0, -200]);
  const yFast = useTransform(scrollY, [0, 1000], [0, -500]);
  const shapeMove = useTransform(scrollY, [0, 1000], [0, 360])

  const overlayStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    zIndex: 10, 
    pointerEvents: "none", 
    overflow: "hidden", 
    transition: "all 1s ease-in-out"
  };

  return (
    <div style={overlayStyle}>
      {shapes.map((shape, index) => (
        <motion.div
          key={shape.id}
          style={{
            position: "absolute",
            top: shape.top,
            left: shape.left,
            y: index % 2 === 0 ? ySlow : yFast,
            zIndex: 1,
            rotate: shapeMove,
            transition: "all 0.05s ease",
          }}
         >
          <motion.div
            style={{
              color: shape.color,
              fontSize: `${shape.size}px`,
            }}
            animate={shape.animate}
            transition={{
              duration: shape.duration,
              repeat: Infinity, 
              ease: "easeInOut",
            }}
           >
            <shape.Icon />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

export default BackgroundCanvas;
