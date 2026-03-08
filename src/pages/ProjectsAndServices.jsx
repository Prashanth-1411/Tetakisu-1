import React from 'react';
import { Link } from 'react-router-dom';
import cityBg from '../assets/images/city-bg.jpg'; // Reusing existing bg

const ProjectsAndServices = () => {
    const categories = [
        {
            title: "Projects",
            path: "/projects",
            desc: "Engineering, Procurement & Construction, Storage Systems, and more."
        },
        {
            title: "Services",
            path: "/services",
            desc: "Engineering, PMC, Site Services, Commissioning, and Case Studies."
        },
        {
            title: "Services - More",
            path: "/services-more",
            desc: "Troubleshooting, Inplant Layout, Sustainability, Negotiation, and Documentation."
        },
        {
            title: "Exports",
            path: "/exports",
            desc: "Racking Accessories, Machining Parts, Pressing Components, and Specialized Parts."
        }
    ];

    return (
        <div className="service-page">
            <div className="service-header" style={{
                backgroundColor: '#002b49',
                padding: '80px 0',
                color: 'white',
                textAlign: 'center',
                backgroundImage: `url(${cityBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
            }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0, 43, 73, 0.8)' }}></div>
                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <h1 style={{ fontSize: '42px', fontWeight: '700', margin: '0 0 10px' }}>Projects & Services</h1>
                    <p style={{ fontSize: '18px', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>Explore our comprehensive range of engineering solutions and services.</p>
                </div>
            </div>

            <div className="container" style={{ padding: '80px 15px' }}>
                <div className="gallery-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                    {categories.map((cat, index) => (
                        <Link to={cat.path} key={index} className="gallery-item" style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div style={{ padding: '40px 30px', textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <h3 style={{ color: '#002b49', fontSize: '24px', marginBottom: '15px', fontWeight: '700' }}>{cat.title}</h3>
                                <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '20px' }}>{cat.desc}</p>
                                <span style={{ color: '#4169E1', fontWeight: '700', textTransform: 'uppercase', fontSize: '14px' }}>View Details <i className="fa fa-arrow-right"></i></span>
                            </div>
                            <div className="gallery-caption" style={{ background: '#4169E1' }}>
                                VIEW {cat.title.toUpperCase()}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectsAndServices;
