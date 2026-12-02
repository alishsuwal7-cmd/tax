import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";

import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";
import CareerPage from "./pages/CareerPage";
import ClientOnboardingPage from "./pages/ClientOnboardingPage";

function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <WhyChooseUs />
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <Navbar />

        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Services */}
          <Route path="/services" element={<ServicesPage />} />

          {/* Contact */}
          <Route path="/contact" element={<ContactPage />} />

          {/* Career */}
          <Route path="/career" element={<CareerPage />} />

          {/* Client Onboarding */}
          <Route
            path="/client-onboarding"
            element={<ClientOnboardingPage />}
          />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
