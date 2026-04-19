import './index.css';
import Navbar       from './components/Navbar';
import SplashPopup  from './components/SplashPopup';
import Hero         from './sections/Hero';
import Story        from './sections/Story';
import Drinks       from './sections/Drinks';
import Footer       from './sections/Footer';

function App() {
  return (
    <>
      <SplashPopup />
      <Navbar />
      <Hero />
      <Story />
      <Drinks />
      <Footer />
    </>
  );
}

export default App;
