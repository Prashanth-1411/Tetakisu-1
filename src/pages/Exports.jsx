import React from 'react';
import { Link } from 'react-router-dom';
import cityBg from '../assets/images/city-bg.jpg';

const Exports = () => {
    const items = [
        { name: "Racking Accessories", path: "/exports/racking", desc: "High-quality racking accessories for export." },
        { name: "Machining Parts", path: "/exports/machining", desc: "Precision machining parts for global markets." },
        { name: "Pressing Components", path: "/exports/pressing", desc: "Durable pressing components." },
        { name: "Specialized Components", path: "/exports/specialized", desc: "Custom specialized components for unique needs." }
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
                    <h1 style={{ fontSize: '42px', fontWeight: '700', marginBottom: '10px' }}>Exports</h1>
                    <p style={{ fontSize: '18px', opacity: 0.9 }}>Global Export Quality Components</p>
                </div>
            </div>

            <div className="container" style={{ padding: '80px 15px' }}>
                <div className="services-grid">
                    {items.map((item, index) => (
                        <Link to={item.path} key={index} className="service-card">
                            <div className="service-card-inner">
                                <div className="service-icon">
                                    <i className="fa fa-globe"></i>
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

export default Exports;
