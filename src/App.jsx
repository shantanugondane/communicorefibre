import "./App.css";
import Companies from "./components/Companies/Companies";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import GetStarted from "./components/GetStarted/GetStarted";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Residencies from "./components/Residencies/Residencies";
import Value from "./components/Value/Value";
import AboutUs from "./components/AboutUs/AboutUs";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import FutureRoadmap from "./components/FutureRoadmap/FutureRoadmap";
import LeadershipTeam from "./components/LeadershipTeam/LeadershipTeam";
import NetworkFootprint from "./components/NetworkFootprint/NetworkFootprint";
import Partners from "./components/Partners/Partners";

function App() {
  return (
    <div className="App">
      <div>
        <div className="white-gradient" />
        <Header />
        <Hero />
      </div>
      
      <AboutUs />
      <WhyChooseUs />
      <FutureRoadmap />
      <LeadershipTeam />
      <NetworkFootprint />
      <Partners />
      {/* <Value/> */}
      {/* <Companies /> */}
      <Contact/>
      <GetStarted/>
      <Footer/>
    </div>
  );
}

export default App;
