import React, { useEffect } from 'react';
import expoImage from '../../assets/images/dubai-expo.jpg'; // Placeholder

const DubaiExpo2018 = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="event-detail-page">
            <div className="container" style={{ padding: '60px 15px' }}>
                <h1 style={{ color: '#002b49', marginBottom: '20px' }}>Middle East Exhibition Dubai 2018</h1>
                <div style={{ paddingBottom: '20px', color: '#777' }}>
                    <strong>Date:</strong> 06 March 2018 <br />
                    <strong>Location:</strong> Dubai
                </div>

                <img src={expoImage} alt="Middle East Exhibition Dubai 2018" style={{ maxWidth: '100%', marginBottom: '30px' }} />

                <div className="event-body">
                    <p style={{ lineHeight: '1.6', color: '#555' }}>
                        Detail content for Middle East Exhibition Dubai 2018 goes here.
                        We showcased our latest engineering solutions and forged strong partnerships in the region.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DubaiExpo2018;
