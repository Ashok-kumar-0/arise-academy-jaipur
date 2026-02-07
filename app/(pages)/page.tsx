"use client";
import AboutUs from "./_components/AboutUs";
import Hero from "./_components/Hero";
import HeroBanner  from "./_components/HeroBanner";
import MissionVision from "./_components/MissionVision";
import DrKhaleel from "./_components/DrKhaleel";

import WhyAriseKerala from "./_components/WhyAriseKerala";
import OurStudents​ from "./_components/OurStudents"
import ChatContact from "./_components/ChatContact"
import DrJazeerAbdul from "./_components/DrJazeerAbdul";
import LatestPhotos from  "./_components/LatestPhotos"
import CoursesSection from "./_components/Cources"
import FAQSection from "./_components/FAQSection";

function Home() {
  
  return (
    <div>
      <Hero />
      {/* <HeroBanner /> */}
      <AboutUs />
      <MissionVision />
      <DrKhaleel />
      <CoursesSection />
      <WhyAriseKerala />
      <OurStudents />
      <DrJazeerAbdul />
      <ChatContact />
      <LatestPhotos />
      <FAQSection />
    </div>
  )
}

export default Home
