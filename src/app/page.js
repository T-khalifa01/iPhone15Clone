import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Model from "./components/Model";
import Features from "./components/Features";
import Chip from "./components/Chip";
import Footer from "./components/Footer";

// import GsapFrom from "./components/GsapFrom";
// import GsapStagger from "./components/GsapStagger";
// import GsapTimeline from "./components/GsapTimeline";
// import GsapTo from "./components/GsapTo";


const page = () => {
  return (
    // <div>
    //   home page
    //   <GsapTo />
    //   <GsapFrom />
    //   <GsapTimeline />
    //   <GsapStagger />
    // </div>
    <main id="root"  className="bg-black">
      <Navbar />
      <Hero />
      <Highlights />
      <Model />
      <Features/>
      <Chip />
      <Footer/>
    </main>
  );
}

export default page;