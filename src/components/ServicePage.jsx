import React from 'react';

const ServicePage = ({ title, category }) => {
    return (
        <div className="service-page">
            <div className="service-header" style={{
                backgroundColor: '#002b49', // Brand Blue
                padding: '60px 0',
                color: 'white',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '36px', fontWeight: '700', margin: 0 }}>{title}</h1>
                    <p style={{ margin: '10px 0 0', opacity: 0.8 }}>{category}</p>
                </div>
            </div>

            <div className="container" style={{ padding: '50px 20px' }}>
                <p style={{ fontSize: '18px', color: '#666', lineHeight: '1.6' }}>
                    Details about <strong>{title}</strong> will be available here soon.
                </p>
            </div>
        </div>
    );
};

export default ServicePage;
