import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/logo.png';

import RightSidebar from './RightSidebar';

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Renamed for clarity
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="site-header">
      {/* ... topbar code ... */}
      <div className="topbar">
        <div className="container">
          <div className="topbar-row">
            {/* Phone Numbers */}
            <div className="contact-group phones">
              <span className="contact-item"><i className="bx bxl-whatsapp"></i> +91 78109 42414</span>
              <span className="contact-item"><i className="bx bxs-phone"></i> +91 78109 42415</span>
              <span className="contact-item"><i className="bx bxs-phone"></i> +91 78109 42416</span>
              <span className="contact-item"><i className="bx bxs-phone"></i> +91 78109 42417</span>
              <span className="contact-item"><i className="bx bxs-phone"></i> +91 78109 42418</span>
              <span className="contact-item"><i className="bx bxs-phone"></i> +91 78109 42419</span>
            </div>

            {/* Emails */}
            <div className="contact-group emails">
              <span className="contact-item"><i className="bx bxs-envelope"></i> sales@tetakisu.com</span>
              <span className="contact-item"><i className="bx bxs-envelope"></i> projects@tetakisu.com</span>
              <span className="contact-item"><i className="bx bxs-envelope"></i> admin@tetakisu.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header: Logo + Nav */}
      <div className="main-header">
        <div className="container">
          <div className="header-inner">

            {/* Logo Section */}
            <div className="logo-wrapper">
              <Link to="/">
                <img src={logo} alt="Tetakisu Engineers India Projects Pvt Ltd" className="logo-img" />
              </Link>
            </div>

            {/* Navigation Section */}
            <div className="nav-wrapper">
              {/* Main Nav - Hidden on Mobile via CSS, no longer relying on js toggle for visibility, strict separation */}
              <nav className="main-nav">
                <ul>
                  <li><Link to="/" className="active">HOME</Link></li>
                  <li><Link to="/about">ABOUT US</Link></li>
                  <li className="has-dropdown">
                    <Link to="/projects-and-services" className="nav-link">PROJECTS & SERVICES <i className='bx bx-chevron-down'></i></Link>
                    <div className="mega-menu">
                      <div className="mega-menu-inner">
                        <div className="mega-column">
                          <h3><Link to="/projects">PROJECTS</Link> <i className='bx bx-chevron-down'></i></h3>
                          <ul>
                            <li><Link to="/projects/epc">Engineering, Procurement & Construction (EPC)</Link></li>
                            <li><Link to="/projects/storage">Storage & Warehouse Management Systems</Link></li>
                            <li><Link to="/projects/material-handling">Material Handling & Industrial Packaging</Link></li>
                          </ul>
                        </div>
                        <div className="mega-column">
                          <h3><Link to="/services">SERVICES</Link> <i className='bx bx-chevron-down'></i></h3>
                          <ul>
                            <li><Link to="/services/engineering">Engineering Services</Link></li>
                            <li><Link to="/services/pmc">PMC Services</Link></li>
                            <li><Link to="/services/site">Site Services</Link></li>
                            <li><Link to="/services/commissioning">Commissioning Services</Link></li>
                            <li><Link to="/services/case-studies">Case Studies</Link></li>
                          </ul>
                        </div>
                        <div className="mega-column">
                          <h3><Link to="/services-more">SERVICES - MORE</Link> <i className='bx bx-chevron-down'></i></h3>
                          <ul>
                            <li><Link to="/services/troubleshooting">Troubleshooting/Maintenance Services</Link></li>
                            <li><Link to="/services/inplant">Inplant Layout And Material Handling</Link></li>
                            <li><Link to="/services/sustainability">Business Sustainability Assessment</Link></li>
                            <li><Link to="/services/negotiation">Commercial Negotiation</Link></li>
                            <li><Link to="/services/documentation">As-Built Documentation</Link></li>
                          </ul>
                        </div>
                        <div className="mega-column">
                          <h3><Link to="/exports">EXPORTS</Link> <i className='bx bx-chevron-down'></i></h3>
                          <ul>
                            <li><Link to="/exports/racking">Racking Accessories</Link></li>
                            <li><Link to="/exports/machining">Machining Parts</Link></li>
                            <li><Link to="/exports/pressing">Pressing Components</Link></li>
                            <li><Link to="/exports/specialized">Specialized Components</Link></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li><Link to="/careers">CAREERS</Link></li>
                  <li><Link to="/events">EVENTS & AWARDS</Link></li>
                  <li><Link to="/contact">CONTACT</Link></li>
                </ul>
              </nav>

              {/* Icons: Search + Menu */}
              <div className="header-actions">
                <button className="search-btn" onClick={() => setIsSearchOpen(!isSearchOpen)}>
                  <i className={`bx ${isSearchOpen ? 'bx-x' : 'bx-search'}`}></i>
                </button>
                <button className="menu-btn" onClick={() => setIsSidebarOpen(true)}>
                  <i className='bx bx-menu'></i>
                </button>

                {/* Search Popup */}
                {isSearchOpen && (
                  <div className="search-popup">
                    <form onSubmit={handleSearch}>
                      <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                      />
                      <button type="submit">SEARCH</button>
                    </form>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar */}
            <RightSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
