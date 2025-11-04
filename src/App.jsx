import React from "react";
import NavBar from "./Components/Header/Navbar";
import Hero from "./Components/HeroSection/Hero";
import Courses from "./Components/CoursesSection/Courses";
import Skill from "./Components/SkillSecrtion/Skill";
import About from "./Components/AboutSection/About";
import Experience from "./Components/Expertise/Experience";
import Testimonial from "./Components/TestimonialSection/Testimonial";
import Footer from "./Components/footer/Footer";
import Community from "./Components/CommunitySection/Community";

function App() {
  return (
    <div>
      <NavBar />
      <div className="bg-[#E4F1FC]">
        <Hero />
        <Courses />
        <Skill />
        <About />
        <Experience />
        <Testimonial />
        <Community />
        <Footer />
      </div>
    </div>
  );
}

export default App;
