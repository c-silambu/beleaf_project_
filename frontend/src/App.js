
import './App.css';
import Brands from './Components/Brands/Brands';
import Contact from './Components/Contact/Contact';
import Features from './Components/Features/Features';
import Hero from './Components/Hero/Hero';
import Navbar from './Components/Navbar/Navbar';
import Platform from './Components/Platform/Platform';
import Advisors from './Components/Team/Advisors';
import Timeline from './Components/Timeline/Timeline';
import TokenAllocation from './Components/TokenAllocation/TokenAllocation';
import TokenInfo from './Components/Tokeninfo/TokenInfo';

function App() {
  return (
   <>
   <Navbar/>
   <Hero/>
   <TokenInfo/>
   <Features/>
   <Brands/>
   <Timeline/>
   <Advisors/>
   <TokenAllocation/>
   <Platform/>
   <Contact/>
   </>
  );
}

export default App;
