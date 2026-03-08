import { Link } from 'react-router-dom';
import cityBg from '../../assets/images/city-bg.jpg';

const ContactExperts = () => {
    return (
        <div className="contact-experts-section" style={{ backgroundImage: `url(${cityBg})` }}>
            <div className="yellow-overlay"></div>
            <div className="container relative-z">
                <div className="contact-expert-content">
                    <h2 className="contact-expert-title">Contact Tetakisu Experts</h2>
                    <p className="contact-expert-desc">
                        Connect With Our Experts To Learn More About How The Tetakisu Cloud Helps You To Innovate, Improve Productivity And Achieve New Levels Of Efficiency.
                    </p>
                    <Link to="/contact" className="btn btn-white-blue">CONTACT WITH US</Link>
                </div>
            </div>
        </div>
    );
};

export default ContactExperts;
