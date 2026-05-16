import React from "react";
import Hero from "./WorkComponents/Hero";
import CaseStudySection from "./WorkComponents/CaseStudySection";
import StatsSection from "./WorkComponents/StatsSection";
import SocialCampaing from "./WorkComponents/SocialCampaing";
import Result from "./WorkComponents/Result";
import VideoSection from "./WorkComponents/VideoSection";

const Work = () => {
  return (
    <div id="work" className="scroll-mt-20"> 
      <Hero />
      <CaseStudySection />
      <StatsSection />
      <SocialCampaing />
      <Result />
      <VideoSection />
    </div>
  );
};

export default Work;
