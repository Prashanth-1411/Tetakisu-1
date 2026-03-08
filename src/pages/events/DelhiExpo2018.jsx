import React, { useEffect } from 'react';
import expoImage from '../../assets/images/delhi-expo-2018.png'; // Placeholder

const DelhiExpo2018 = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="event-detail-page">
            <div className="container" style={{ padding: '60px 15px' }}>
                <h1 style={{ color: '#002b49', marginBottom: '20px' }}>India Warehousing Show - Delhi 2018</h1>
                <div style={{ paddingBottom: '20px', color: '#777' }}>
                    <strong>Date:</strong> 01 January 2018 <br />
                    <strong>Location:</strong> Delhi
                </div>

                <img src={expoImage} alt="India Warehousing Show - Delhi 2018" style={{ maxWidth: '100%', marginBottom: '30px' }} />

                <div className="event-body">
                    <p style={{ lineHeight: '1.6', color: '#555' }}>
                        Detail content for India Warehousing Show - Delhi 2018 goes here.
                        A major event showcasing the latest in warehousing and logistics.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DelhiExpo2018;
