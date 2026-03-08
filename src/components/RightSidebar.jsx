import React from 'react';
import { Link } from 'react-router-dom';

const RightSidebar = ({ isOpen, onClose }) => {
    return (
        <>
            {/* Overlay */}
            <div
                className={`sidebar-overlay ${isOpen ? 'active' : ''}`}
                onClick={onClose}
            ></div>

            {/* Sidebar */}
            <div className={`right-sidebar ${isOpen ? 'active' : ''}`}>
                <button className="close-sidebar-btn" onClick={onClose}>
                    <i className='bx bx-x'></i>
                </button>

                <div className="sidebar-content">
                    {/* Section 1: About */}
                    <div className="sidebar-section">
                        <h3>About</h3>
                        <p>
                            Tetakisu Engineers was founded in 2004, we pride ourselves on our accountability and ability to provide Specialized End-to-End solutions on Engineering Procurement and Construction, Storage & warehouse management system, Material handling & Industrial packaging.
                        </p>
                    </div>

                    <hr className="sidebar-divider" />

                    {/* Section 2: Menu Second */}
                    <div className="sidebar-section">
                        <h3>Menu Second</h3>
                        <ul className="sidebar-links">
                            <li><Link to="/why-choose-us" onClick={onClose}>COMPANY OVERVIEW</Link></li>
                            <li><Link to="/careers" onClick={onClose}>CAREERS</Link></li>
                            <li><Link to="/events" onClick={onClose}>OUR AWARDS</Link></li>
                            <li><Link to="/teams" onClick={onClose}>TEAMS</Link></li>
                        </ul>
                    </div>

                    <hr className="sidebar-divider" />

                    {/* Section 3: Socials */}
                    <div className="sidebar-section social-section">
                        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <i className='bx bxl-facebook'></i>
                        </a>
                        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <i className='bx bxl-linkedin'></i>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
};

export default RightSidebar;
