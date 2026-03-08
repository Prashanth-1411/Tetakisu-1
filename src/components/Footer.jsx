import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png'; // Verify path
import footerBg from '../assets/images/bg/footer-bg.png'; // Use the copied bg

const Footer = () => {
    return (
        <footer className="footer-section" style={{ backgroundImage: `url(${footerBg})` }}>
            <div className="container">
                <div className="footer-top">
                    <div className="footer-row">
                        {/* Column 1: About Us */}
                        <div className="footer-col about-col">
                            <h3 className="footer-title">About Us</h3>
                            <div className="footer-logo">
                                <img src={logo} alt="Tetakisu Engineers" />
                            </div>
                            <p className="footer-text">
                                Tetakisu Engineers was founded in 2004, we pride ourselves on our accountability and ability to provide Specialized End-to-End solutions on Engineering Procurement and Construction, Storage & warehouse management system, Material handling & Industrial packaging.
                            </p>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div className="footer-col links-col">
                            <h3 className="footer-title">Quick Links</h3>
                            <ul className="footer-links">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/projects">Projects</Link></li>
                                <li><Link to="/events">Gallery</Link></li>
                                <li><Link to="/contact">Contact Us</Link></li>
                            </ul>
                        </div>

                        {/* Column 3: Company (Menu second from original) */}
                        <div className="footer-col links-col">
                            <h3 className="footer-title">Company</h3>
                            <ul className="footer-links">
                                <li><Link to="/why-choose-us">Company Overview</Link></li>
                                <li><Link to="/careers">Careers</Link></li>
                                <li><Link to="/events">Our Awards</Link></li>
                                <li><Link to="/teams">Teams</Link></li>
                            </ul>
                        </div>

                        {/* Column 4: Contact & Social */}
                        <div className="footer-col contact-col">
                            <h3 className="footer-title">Socialise With Us</h3>
                            <div className="footer-social-icons mb-3" style={{ marginBottom: '15px' }}>
                                <a href="#"><i className='bx bxl-facebook-square'></i></a>
                                <a href="#"><i className='bx bxl-linkedin-square'></i></a>
                            </div>

                            <ul className="contact-list">
                                <li>
                                    <i className='bx bx-home'></i>
                                    <span>No. 237/1, Rohini Flats, 100 Feet Road, Anna Nagar West,<br />Chennai - 600 101, Tamilnadu.</span>
                                </li>
                                <li>
                                    <i className='bx bx-envelope'></i>
                                    <a href="mailto:sales@tetakisu.com">sales@tetakisu.com</a>
                                </li>
                                <li>
                                    <i className='bx bx-envelope-open'></i>
                                    <a href="mailto:projects@tetakisu.com">projects@tetakisu.com</a>
                                </li>
                                <li>
                                    <i className='bx bx-envelope'></i>
                                    <a href="mailto:admin@tetakisu.com">admin@tetakisu.com</a>
                                </li>
                                <li>
                                    <i className='bx bxl-whatsapp'></i>
                                    <span>+91 044 65555898</span>
                                </li>
                                <li>
                                    <i className='bx bxl-whatsapp'></i>
                                    <span>+91 7810942414</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-row">
                        <p className="copyright-text">© Copyright Tetakisu Engineers 2022. All Rights Reserved.</p>
                        <div className="footer-bottom-social">
                            <a href="#"><i className='bx bxl-facebook'></i></a>
                            <a href="#"><i className='bx bxl-linkedin'></i></a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
