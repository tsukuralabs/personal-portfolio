import AboutMe from "./AboutMe";
import EducationSection from "./EducationSection";
import Experience from "./Experience";
import PortfolioPage from "./PortfolioPage";
import Projects from "./Projects";
import Skills from "./Skills";

const Home = () => {
  return (
    <div className="min-h-full bg-amber-50">
      <PortfolioPage />
      <AboutMe />
      <Experience />
      <Projects />
      <Skills />
      <EducationSection />
    </div>
  );
};

export default Home;
