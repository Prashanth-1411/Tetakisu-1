import React, { useEffect } from 'react';
import structureImg from '../assets/images/about/structure.jpg';

import civilCatalog from '../assets/catalogs/civil-catalog.pdf';
import materialCatalog from '../assets/catalogs/material-handling.pdf';
import flyerCatalog from '../assets/catalogs/flyer-catalog.pdf';
import epcCatalog from '../assets/catalogs/epc-catalog.pdf';
import plasticCatalog from '../assets/catalogs/plastic-pallet.pdf';
import rackCatalog from '../assets/catalogs/rack-catalog.pdf';
import ProductsServices from '../components/about/ProductsServices';
import QualityWork from '../components/about/QualityWork';
import ContactExperts from '../components/about/ContactExperts';
import OurTeam from '../components/home/OurTeam';
import Newsletter from '../components/home/Newsletter';

const About = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="about-page">
            {/* Page Header (Consistent with ServicePage) */}
            <div className="page-header">
                <div className="container">
                    <h1 className="page-title">About Us</h1>
                    <p className="page-breadcrumb">General</p>
                </div>
            </div>

            {/* Main Content Section */}
            <section className="section about-content-section">
                <div className="container">
                    <div className="about-layout-split">
                        <div className="about-image-col">
                            <img src={structureImg} alt="Industrial Structure" />
                        </div>
                        <div className="about-text-col">
                            <span className="section-subtitle">ABOUT TETAKISU</span>
                            <h2 className="section-title-large">Running Industrial Business Successfully Since 2004</h2>

                            <p className="about-desc">
                                Tetakisu Engineers was founded in 2004, we pride ourselves on our accountability and ability to provide Specialized End-to-End solutions on <span className="highlight-red">Material handling & storage systems, Industrial Packaging, Warehouse systems, engineering, procurement and construction management services.</span>
                            </p>

                            <p className="about-desc">
                                Our reputation in the industry is that of having successfully completed 560+ projects throughout the globe. We a multidisciplinary firm, have proven reliability and dedication to customer service. Our Customers have come to rely on us for innovative and cost-efficient solutions.
                            </p>
                        </div>
                    </div>

                    {/* Responsibility / Mission / Vision Section */}
                    <div className="responsibility-section">
                        <div className="section-label-centered">
                            <span>OUR RESPONSIBILITY</span>
                        </div>

                        <div className="mission-vision-grid">
                            {/* Mission */}
                            <div className="mv-item">
                                <div className="mv-icon">
                                    <i className='bx bx-desktop'></i>
                                </div>
                                <div className="mv-content">
                                    <h3>Our Mission</h3>
                                    <p>Our Mission is to strive for excellence in understanding industry's constantly changing demands providing innovative and value added solutions and build long term relationships with clients through superior service and quality. The determination and commitment is our unrelenting pursuit of our goal, ensuring a positive contribution to society.</p>
                                </div>
                            </div>

                            {/* Vision */}
                            <div className="mv-item">
                                <div className="mv-icon">
                                    <i className='bx bx-extension'></i> {/* Puzzle piece/Innovation */}
                                </div>
                                <div className="mv-content">
                                    <h3>Our Vision</h3>
                                    <p>Bring inspiration, innovation, and to deliver unprecedented and sustained business results for our clients.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Catalogs Section */}
                <div className="catalogs-section">
                    <div className="section-header-center">
                        <span className="section-subtitle">DOWNLOAD</span>
                        <h2 className="section-title-large">Tetakisu Catalogs</h2>
                    </div>

                    <div className="catalogs-grid">
                        <a href={civilCatalog} target="_blank" rel="noopener noreferrer" className="btn-catalog">CIVIL CATALOG</a>
                        <a href={materialCatalog} target="_blank" rel="noopener noreferrer" className="btn-catalog">MATERIAL HANDLING</a>
                        <a href={flyerCatalog} target="_blank" rel="noopener noreferrer" className="btn-catalog">FLYER CATALOG</a>
                        <a href={epcCatalog} target="_blank" rel="noopener noreferrer" className="btn-catalog">EPC CATALOG</a>
                        <a href={plasticCatalog} target="_blank" rel="noopener noreferrer" className="btn-catalog">PLASTIC PALLET</a>
                        <a href={rackCatalog} target="_blank" rel="noopener noreferrer" className="btn-catalog">RACK CATALOG</a>
                    </div>
                </div>
            </section>

            <ProductsServices />

            <QualityWork />

            <ContactExperts />

            <OurTeam subtitle="LEADERSHIPS" title="Our Team" description="" />

            <Newsletter />
        </div>
    );
};

export default About;
