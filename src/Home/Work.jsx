import React from "react";
import Hero from "./WorkComponents/Hero";
import CaseStudySection from "./WorkComponents/CaseStudySection";
import StatsSection from "./WorkComponents/StatsSection";
import SocialCampaing from "./WorkComponents/SocialCampaing";
import Result from "./WorkComponents/Result";
import VideoSection from "./WorkComponents/VideoSection";

const Work = () => {
  return (
    <div id="work">
      <Hero></Hero>
      <CaseStudySection></CaseStudySection>
      <StatsSection></StatsSection>
      <SocialCampaing></SocialCampaing>
      <Result></Result>
      <VideoSection></VideoSection>
    </div>
  );
};

export default Work;
