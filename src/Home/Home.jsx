import React from "react";
import Hero from "./HomeComponents/Hero";
import CaseStudySection from "./HomeComponents/CaseStudySection";
import StatsSection from "./HomeComponents/StatsSection";
import SocialCampaing from "./HomeComponents/SocialCampaing";
import Result from "./HomeComponents/Result";
import VideoSection from "./HomeComponents/VideoSection";

const Home = () => {
  return (
    <div>
      <Hero></Hero>
      <CaseStudySection></CaseStudySection>
      <StatsSection></StatsSection>
      <SocialCampaing></SocialCampaing>
      <Result></Result>
      <VideoSection></VideoSection>
    </div>
  );
};

export default Home;
