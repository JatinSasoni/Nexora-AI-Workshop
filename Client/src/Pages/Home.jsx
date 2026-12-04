import LandingNav from "../Components/Landing/LandingNav";
import Hero from "../Components/Landing/Hero";
import BuiltOn from "../Components/Landing/BuiltOn";
import Problem from "../Components/Landing/Problem";
import Features from "../Components/Landing/Features";
import Community from "../Components/Landing/Community";
import HowItWorks from "../Components/Landing/HowItWorks";
import Pricing from "../Components/Landing/Pricing";
import Faq from "../Components/Landing/Faq";
import FinalCta from "../Components/Landing/FinalCta";
import LandingFooter from "../Components/Landing/LandingFooter";

const Home = () => (
  <div className="lp min-h-screen bg-night text-fg antialiased overflow-x-clip">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-fg focus:text-night focus:px-4 focus:py-2 focus:rounded-lg"
    >
      Skip to content
    </a>
    <LandingNav />
    <main id="main">
      <Hero />
      <BuiltOn />
      <Problem />
      <Features />
      <Community />
      <HowItWorks />
      <Pricing />
      <Faq />
      <FinalCta />
    </main>
    <LandingFooter />
  </div>
);

export default Home;
