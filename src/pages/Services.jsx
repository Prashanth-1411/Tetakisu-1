import React from 'react';
import { Link } from 'react-router-dom';
import cityBg from '../assets/images/city-bg.jpg';

const Services = () => {
    const items = [
        { name: "Engineering Services", path: "/services/engineering", desc: "Comprehensive engineering design and analysis." },
        { name: "PMC Services", path: "/services/pmc", desc: "Project Management Consultancy for seamless execution." },
        { name: "Site Services", path: "/services/site", desc: "On-site support and management services." },
        { name: "Commissioning Services", path: "/services/commissioning", desc: "End-to-end commissioning and handover." },
        { name: "Case Studies", path: "/services/case-studies", desc: "Real-world examples of our success stories." }
    ];

    return (
        <div className="service-page">
            <div className="service-header" style={{
                backgroundImage: `url(${cityBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                padding: '80px 0',
                color: 'white',
                textAlign: 'center',
                position: 'relative'
            }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0, 43, 73, 0.8)' }}></div>
                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <h1 style={{ fontSize: '42px', fontWeight: '700', marginBottom: '10px' }}>Services</h1>
                    <p style={{ fontSize: '18px', opacity: 0.9 }}>World-Class Engineering Services</p>
                </div>
            </div>

            <div className="container" style={{ padding: '80px 15px' }}>
                <div className="services-grid">
                    {items.map((item, index) => (
                        <Link to={item.path} key={index} className="service-card">
                            <div className="service-card-inner">
                                <div className="service-icon">
                                    <i className="fa fa-wrench"></i>
                                </div>
                                <h3>{item.name}</h3>
                                <p>{item.desc}</p>
                                <span className="read-more">Read More <i className="fa fa-arrow-right"></i></span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
