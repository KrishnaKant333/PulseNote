import { BackToTop } from './components/BackToTop';
import { Changelog } from './components/Changelog';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Pricing } from './components/Pricing';
import { ProductDemo } from './components/ProductDemo';
import { Workflow } from './components/Workflow';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductDemo />
        <Workflow />
        <Features />
        <Pricing />
        <Changelog />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
