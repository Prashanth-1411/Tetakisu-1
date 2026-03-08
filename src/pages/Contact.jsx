import React, { useEffect } from 'react';
import mapBg from '../assets/images/map-bg.png';

const Contact = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="contact-page">
            {/* Page Header */}
            <div className="page-header">
                <div className="container">
                    <h1 className="page-title">Contact</h1>
                    <p className="page-breadcrumb">Home / Contact</p>
                </div>
            </div>

            {/* Contact Content Section */}
            <div className="contact-content-section" style={{ backgroundImage: `url(${mapBg})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'contain' }}>
                <div className="container">
                    <div className="contact-grid">
                        {/* Left Column: Info */}
                        <div className="contact-info-col">
                            <span className="contact-subtitle">GET IN TOUCH WITH US</span>
                            <h2 className="contact-heading">You've Any Question? <br />Feel Free To Contact Us</h2>

                            <div className="contact-details-block">
                                <p className="contact-label">Call us for immediate support on this number</p>
                                <h3 className="contact-phone">+91 78109 42414 | +91 78109 42412</h3>
                            </div>

                            <div className="contact-details-block">
                                <p className="contact-label">Send us email for any kind of inquiry</p>
                                <h3 className="contact-email">sales@tetakisu.com</h3>
                            </div>
                        </div>

                        {/* Right Column: Form */}
                        <div className="contact-form-col">
                            <form className="contact-form">
                                <div className="form-group">
                                    <input type="text" placeholder="Your Name" className="form-control" />
                                </div>
                                <div className="form-group">
                                    <input type="email" placeholder="Your Email" className="form-control" />
                                </div>
                                <div className="form-group">
                                    <input type="text" placeholder="Subject" className="form-control" />
                                </div>
                                <div className="form-group">
                                    <textarea placeholder="Message" className="form-control textarea-control"></textarea>
                                </div>
                                <button type="submit" className="btn-send-message">SEND MESSAGE</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Locations Section */}
            <div className="contact-locations-section">
                <div className="container">
                    <div className="locations-grid">
                        {/* Corporate Office */}
                        <div className="location-card">
                            <h3 className="location-title"><i className="fa fa-home"></i> Corporate Office</h3>
                            <p className="location-address">
                                No. 237/1, Rohini Flats, 100 Feet Road<br />
                                Anna Nagar West, Chennai - 600101,<br />
                                Tamil Nadu, India
                            </p>
                            <h4 className="location-phone-title"><i className="fa fa-mobile"></i> Phone</h4>
                            <p className="location-phone">
                                044 65555898<br />
                                +91-7810942412
                            </p>
                        </div>

                        {/* Delhi */}
                        <div className="location-card">
                            <h3 className="location-title"><i className="fa fa-home"></i> Delhi</h3>
                            <p className="location-address">
                                2/373 Ambedkar Nagar<br />
                                New Delhi – 110062
                            </p>
                            <h4 className="location-phone-title"><i className="fa fa-mobile"></i> Phone</h4>
                            <p className="location-phone">
                                +91 78109 42412, +91 78109 42415
                            </p>
                        </div>

                        {/* Mumbai */}
                        <div className="location-card">
                            <h3 className="location-title"><i className="fa fa-home"></i> Mumbai</h3>
                            <p className="location-address">
                                C96B, HGS Society<br />
                                Rajali path Ramnagar, New Avre Road<br />
                                Dombivli East Thane Dist – Mumbai
                            </p>
                            <h4 className="location-phone-title"><i className="fa fa-mobile"></i> Phone</h4>
                            <p className="location-phone">
                                +91 78109 42412, +91 78109 42415
                            </p>
                        </div>

                        {/* Regional Office */}
                        <div className="location-card">
                            <h3 className="location-title"><i className="fa fa-home"></i> Regional Office (Bengaluru)</h3>
                            <p className="location-address">
                                P152, 2nd Floor, 8th main,12th sector,<br />
                                Jeevan Bima Nagar,<br />
                                Bengaluru - 560075
                            </p>
                            <h4 className="location-phone-title"><i className="fa fa-mobile"></i> Phone</h4>
                            <p className="location-phone">
                                +91 78109 42412, +91 78109 42415
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Map Section */}
            <div className="contact-map-section">
                <iframe
                    src="https://www.google.com/maps/d/embed?mid=1GYrmUlN5tcziX6X0we-aRZZnHVDdHeY&ehbc=2E312F"
                    width="100%"
                    height="480"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Tetakisu Engineers Locations"
                ></iframe>
            </div>
        </div>
    );
};

export default Contact;
