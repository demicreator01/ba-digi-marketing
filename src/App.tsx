import { Routes, Route } from 'react-router-dom';
import { ScrollToTop } from './components/shared/ScrollToTop';
import { ProgressBar } from './components/shared/ProgressBar';
import { Navbar } from './components/shared/Navbar';
import { Footer } from './components/shared/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PackagesPage } from './pages/PackagesPage';
import { ContactPage } from './pages/ContactPage';

function App() {
  return (
    <>
      <ScrollToTop />
      <ProgressBar />
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
