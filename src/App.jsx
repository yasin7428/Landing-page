import BackgroundCanvas from "./component/BackgroundCanvas";
import HeroSection from "./component/HeroSection";
import ContentSection from "./component/ContentSection";
import FooterSection from "./component/FooterSection";
import CtaSection from "./component/CtaSection";
import React from "react";

function App() {
    return (
    <div>
        <BackgroundCanvas />
        <HeroSection />
        <ContentSection />
        <CtaSection />
        <FooterSection />
    </div>
    );
}

export default App;