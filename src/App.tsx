import './App.css';
import Navbar from './components/Navbar';
import Carousel from './components/Carousel';
import Services from './components/Services';
import Why from './components/Why';
import About from './components/About';
import Branches from './components/Branches';
import Team from './components/Team';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import ChatWidget from './components/ChatWidget';
import {
  services,
  whyCards,
  branches,
  teamTabs,
} from './data/content';

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Navbar />
        </div>
      </header>
      <div className="container">
        <Carousel />
        <Services items={services} />
        <Why cards={whyCards} />
        <About />
        <Branches branches={branches} />
        <Team tabs={teamTabs} />
        <ContactForm />
        <Footer />
        <FloatingCTA />
        <ChatWidget />
      </div>
    </>
  );
}
