import About from "../components/About";
import AcademicAchievements from "../components/AcademicAchievements";
import Certificates from "../components/Certificates";
import CertificatesGallery from "../components/CertificatesGallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Home from "../components/Home";
import Internships from "../components/Internships";
import Projects from "../components/Projects";
import SoftSkills from "../components/SoftSkills";
import Skills from "./Skills";

function App() {
  return (
    <>

      <Home />
      <About />
      <Skills />
      <SoftSkills />
      <Certificates />
      <AcademicAchievements />
      <Projects />
      <Internships />
      <CertificatesGallery />
      <Contact />
      <Footer />
    </>
  );
}

export default App;