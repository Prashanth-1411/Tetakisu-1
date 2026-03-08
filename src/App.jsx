import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import ServicePage from './components/ServicePage';
import SearchResults from './components/SearchResults';
import Home from './pages/Home';
import './App.css';

import Footer from './components/Footer';
import About from './pages/About';
import Career from './pages/Career';
import Events from './pages/Events';
import DefenceExpo2018 from './pages/events/DefenceExpo2018';
import DubaiExpo2018 from './pages/events/DubaiExpo2018';
import MumbaiExpo2018 from './pages/events/MumbaiExpo2018';
import DelhiExpo2018 from './pages/events/DelhiExpo2018';
import MumbaiExpo2017 from './pages/events/MumbaiExpo2017';
import DelhiExpo2017 from './pages/events/DelhiExpo2017';
import Contact from './pages/Contact';
import ProjectsAndServices from './pages/ProjectsAndServices';
import Projects from './pages/Projects';
import Services from './pages/Services';
import ServicesMore from './pages/ServicesMore';
import Exports from './pages/Exports';

function App() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className={isHomePage ? "app-container" : "app-container-full"}>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* CATEGORY LANDING PAGES */}
        {/* CATEGORY LANDING PAGES */}
        <Route path="/projects-and-services" element={<ProjectsAndServices />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services-more" element={<ServicesMore />} />
        <Route path="/exports" element={<Exports />} />

        {/* PROJECTS */}
        <Route path="/projects/epc" element={<ServicePage title="Engineering, Procurement & Construction (EPC)" category="Projects" />} />
        <Route path="/projects/storage" element={<ServicePage title="Storage & Warehouse Management Systems" category="Projects" />} />
        <Route path="/projects/material-handling" element={<ServicePage title="Material Handling & Industrial Packaging" category="Projects" />} />

        {/* SERVICES */}
        <Route path="/services/engineering" element={<ServicePage title="Engineering Services" category="Services" />} />
        <Route path="/services/pmc" element={<ServicePage title="PMC Services" category="Services" />} />
        <Route path="/services/site" element={<ServicePage title="Site Services" category="Services" />} />
        <Route path="/services/commissioning" element={<ServicePage title="Commissioning Services" category="Services" />} />
        <Route path="/services/case-studies" element={<ServicePage title="Case Studies" category="Services" />} />

        {/* SERVICES - MORE */}
        <Route path="/services/troubleshooting" element={<ServicePage title="Troubleshooting/Maintenance Services" category="Services - More" />} />
        <Route path="/services/inplant" element={<ServicePage title="Inplant Layout And Material Handling" category="Services - More" />} />
        <Route path="/services/sustainability" element={<ServicePage title="Business Sustainability Assessment" category="Services - More" />} />
        <Route path="/services/negotiation" element={<ServicePage title="Commercial Negotiation" category="Services - More" />} />
        <Route path="/services/documentation" element={<ServicePage title="As-Built Documentation" category="Services - More" />} />

        {/* EXPORTS */}
        <Route path="/exports/racking" element={<ServicePage title="Racking Accessories" category="Exports" />} />
        <Route path="/exports/machining" element={<ServicePage title="Machining Parts" category="Exports" />} />
        <Route path="/exports/pressing" element={<ServicePage title="Pressing Components" category="Exports" />} />
        <Route path="/exports/specialized" element={<ServicePage title="Specialized Components" category="Exports" />} />

        {/* Placeholder Routes for Top Nav */}
        <Route path="/about" element={<About />} />
        <Route path="/careers" element={<Career />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/defence-expo-2018" element={<DefenceExpo2018 />} />
        <Route path="/events/dubai-expo-2018" element={<DubaiExpo2018 />} />
        <Route path="/events/mumbai-expo-2018" element={<MumbaiExpo2018 />} />
        <Route path="/events/delhi-expo-2018" element={<DelhiExpo2018 />} />
        <Route path="/events/mumbai-expo-2017" element={<MumbaiExpo2017 />} />
        <Route path="/events/delhi-expo-2017" element={<DelhiExpo2017 />} />

        <Route path="/contact" element={<Contact />} />

        {/* SIDEBAR SPECIFIC PAGES */}
        <Route path="/why-choose-us" element={<ServicePage title="Why Choose Us" category="Company Overview" />} />
        <Route path="/teams" element={<ServicePage title="Our Teams" category="Company" />} />

        {/* SEARCH RESULTS */}
        <Route path="/search" element={<SearchResults />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
