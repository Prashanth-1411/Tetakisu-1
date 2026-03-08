import React from 'react';
import { Link } from 'react-router-dom';
import cityBg from '../assets/images/city-bg.jpg';

const Projects = () => {
    const items = [
        { name: "Engineering, Procurement & Construction (EPC)", path: "/projects/epc", desc: "Complete EPC solutions for industrial projects." },
        { name: "Storage & Warehouse Management Systems", path: "/projects/storage", desc: "Advanced storage solutions for modern warehouses." },
        { name: "Material Handling & Industrial Packaging", path: "/projects/material-handling", desc: "Efficient material handling and packaging systems." }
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
                    <h1 style={{ fontSize: '42px', fontWeight: '700', marginBottom: '10px' }}>Projects</h1>
                    <p style={{ fontSize: '18px', opacity: 0.9 }}>Delivering Excellence in Every Project</p>
                </div>
            </div>

            <div className="container" style={{ padding: '80px 15px' }}>
                <div className="services-grid">
                    {items.map((item, index) => (
                        <Link to={item.path} key={index} className="service-card">
                            <div className="service-card-inner">
                                <div className="service-icon">
                                    <i className="fa fa-cogs"></i> {/* Generic icon, can be customized */}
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

export default Projects;
