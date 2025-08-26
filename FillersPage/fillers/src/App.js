import './App.css';
import FillersSection from './components/FillersSection';
import Header from './components/Header';
import Footer from './components/Footer';
import FooterBottom from './components/FooterBottom';
import HeroSection from './components/HeroSection';
import PopupModal from './components/PopupModal';

function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection />
      <PopupModal />
      <FillersSection />
      <Footer />
      <FooterBottom />
    </div>
  );
}

export default App;
