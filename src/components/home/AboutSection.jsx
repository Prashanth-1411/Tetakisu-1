import React from 'react';
import { Link } from 'react-router-dom';
import indianoil from '../../assets/images/logos/indianoil.png';
import isuzu from '../../assets/images/logos/isuzu.png';
import nawl from '../../assets/images/logos/nawl.png';
import royal from '../../assets/images/logos/royal-enfield.png';
import tata from '../../assets/images/logos/tata.jpg';
import barc from '../../assets/images/logos/barc.jpg';
import saintgobain from '../../assets/images/logos/saint-gobain.png';
import aboutVideo from '../../assets/images/about-video.jpg';

const AboutSection = () => {
    return (
        <section className="section about-section">
            <div className="container">
                {/* Client Logos Row */}
                <div className="client-logos-row">
                    <div className="logo-slider-track">
                        {/* Set 1 */}
                        <img src={indianoil} alt="IndianOil" />
                        <img src={isuzu} alt="Isuzu" />
                        <img src={nawl} alt="NAWL" />
                        <img src={royal} alt="Royal Enfield" />
                        <img src={tata} alt="Tata" />
                        <img src={barc} alt="BARC" />
                        <img src={saintgobain} alt="Saint-Gobain" />

                        {/* Set 2 (Duplicate for seamless loop) */}
                        <img src={indianoil} alt="IndianOil" />
                        <img src={isuzu} alt="Isuzu" />
                        <img src={nawl} alt="NAWL" />
                        <img src={royal} alt="Royal Enfield" />
                        <img src={tata} alt="Tata" />
                        <img src={barc} alt="BARC" />
                        <img src={saintgobain} alt="Saint-Gobain" />

                        {/* Set 3 (Extra buffer for wide screens) */}
                        <img src={indianoil} alt="IndianOil" />
                        <img src={isuzu} alt="Isuzu" />
                        <img src={nawl} alt="NAWL" />
                        <img src={royal} alt="Royal Enfield" />
                        <img src={tata} alt="Tata" />
                        <img src={barc} alt="BARC" />
                        <img src={saintgobain} alt="Saint-Gobain" />
                    </div>
                </div>

                <div className="about-grid-new">
                    {/* Left Column: Video/Image */}
                    <div className="about-media-col">
                        <div className="video-thumbnail-wrapper responsive-iframe-container">
                            <iframe
                                width="560"
                                height="315"
                                src="https://www.youtube.com/embed/fKn4ZWQhhw8?si=UHha7eFXy0t2xAPt"
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            ></iframe>
                        </div>
                        <div className="about-media-footer">
                            <div className="company-name-line">
                                <span className="line-bar"></span>
                                <strong>Tetakisu Engineers</strong> <span className="text-light">India Projects Pvt. Ltd</span>
                            </div>
                            <button className="btn-review">Review</button>
                        </div>
                    </div>

                    {/* Right Column: Content */}
                    <div className="about-content-col">
                        <span className="intro-overline">INTRODUCING</span>
                        <h2 className="about-heading">ABOUT <span className="text-red">Tetakisu</span></h2>

                        <p className="about-desc">
                            Tetakisu Engineers was founded in 2004, we pride ourselves on our accountability and
                            ability to provide Specialized End-to-End solutions on <span className="text-highlight-red">Engineering Procurement and Construction,
                                Storage & warehouse management system, Material handling & Industrial packaging</span>.
                        </p>

                        <p className="about-desc">
                            Our reputation in the industry is that of having successfully completed 560+ projects
                            throughout the globe. We a multidisciplinary firm, have proven reliability and dedication to
                            customer service. Our Customers have come to rely on us for innovative and cost-efficient
                            solutions.
                        </p>

                        <ul className="about-list">
                            <li>Assured cost saving in existing method through engineering analysis.</li>
                            <li>Experts in providing simple solutions.</li>
                            <li>Experience in the field with high technological knowledge.</li>
                            <li>Ensuring on time delivery through effective project management.</li>
                        </ul>

                        <Link to="/about" className="btn btn-red-fill">READ MORE</Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
