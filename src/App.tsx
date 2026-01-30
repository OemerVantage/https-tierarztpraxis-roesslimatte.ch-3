import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Team from './sections/Team';
import Stats from './sections/Stats';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import Kleintiere from './pages/Kleintiere';
import NutztierePferde from './pages/NutztierePferde';
import Notfall from './pages/Notfall';
import UeberUns from './pages/UeberUns';
import Kontakt from './pages/Kontakt';

// Create a Landing Page component to keep the home route clean
const LandingPage = () => (
  <>
    <Hero />
    <Services />
    <Stats />
    <Team />
    <Testimonials />
    <FAQ />
  </>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<LandingPage />} />
        {/* Placeholder routes for Phase 2 */}
        <Route path="kleintiere" element={<Kleintiere />} />
        <Route path="nutztiere-pferde" element={<NutztierePferde />} />
        <Route path="notfall" element={<Notfall />} />
        <Route path="ueber-uns" element={<UeberUns />} />
        <Route path="kontakt" element={<Kontakt />} />
      </Route>
    </Routes>
  );
}

export default App;
