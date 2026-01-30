import React from "react";
import Tilt from "react-parallax-tilt"
import { LightningIcon, ShildIcon, MobileIcon, GlobalIcon, CodeIcon, ImprovingIcon} from "./Icons";
import "./Cards.css";
import { motion } from "framer-motion";

function Cards() {
    const cards = [
        {
        id: 1,
        icon: <LightningIcon />,
        title: "Lightning Fast",
        description: "Experience blazing fast performance that keeps your users engaged and satisfied."
    },
    {
        id: 2,
        icon: <ShildIcon />,
        title: "Secure by Default",
        description: "Built with security in mind, protecting your data with industry-leading practices."
    },
    {
        id: 3,
        icon: <MobileIcon />,
        title: "Mobile First",
        description: "Perfectly responsive design that looks great on any device, anywhere."
    },
    {
        id: 4,
        icon: <GlobalIcon />,
        title: "Global Reach",
        description: "Deploy globally with edge networks for optimal performance worldwide."
    },
    {
        id: 5,
        icon: <CodeIcon />,
        title: "Developer Friendly",
        description: "Clean APIs and comprehensive documentation make integration a breeze"
    },
    {
        id: 6,
        icon: <ImprovingIcon />,
        title: "Always Improving",
        description: "Continuous updates and new features based on user feedback and needs."
        
    }
]

const cardItemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { duration: 0.5 }
        }
    };

    return (
        <>
            {cards.map((card, index) => (
                <motion.div 
                className="tilt-wrapper"
                key={card.id}
                variants={cardItemVariants}
                >
                <Tilt
                glareEnable={true}
                glareMaxOpacity={0.45}
                scale={1.05}
                perspective={1000}
                transitionSpeed={1500}
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                >

                <div className="card" key={index}>
                    <div className="icon">{card.icon}</div>
                    <div className="card-content">
                        <h2>{card.title}</h2>
                        <p>{card.description}</p>
                    </div>
                </div>
                </Tilt>
                    </motion.div>
            ))}
            </>
    );
}

export default Cards;