import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Services from './components/Services';
import Footer from './components/footer';
import './styles/App.css';
import './styles/Navbar.css';

export default function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <HeroSection />
        <Services />
      </main>
      <Footer />
    </div>
  );
}
