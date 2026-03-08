import React, { useEffect } from 'react';
import expoImage from '../../assets/images/mumbai-expo.jpg'; // Placeholder

const MumbaiExpo2017 = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="event-detail-page">
            <div className="container" style={{ padding: '60px 15px' }}>
                <h1 style={{ color: '#002b49', marginBottom: '20px' }}>Global Engineering Services Exhibition - Mumbai 2017</h1>
                <div style={{ paddingBottom: '20px', color: '#777' }}>
                    <strong>Date:</strong> 01 January 2017 <br />
                    <strong>Location:</strong> Mumbai
                </div>

                <img src={expoImage} alt="Global Engineering Services Exhibition - Mumbai 2017" style={{ maxWidth: '100%', marginBottom: '30px' }} />

                <div className="event-body">
                    <p style={{ lineHeight: '1.6', color: '#555' }}>
                        Detail content for Global Engineering Services Exhibition - Mumbai 2017 goes here.
                        Showcasing our engineering expertise to a global audience.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MumbaiExpo2017;
