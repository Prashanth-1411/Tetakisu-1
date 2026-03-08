import React, { useEffect } from 'react';
import expoImage from '../../assets/images/delhi-expo-2017.png'; // Placeholder

const DelhiExpo2017 = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="event-detail-page">
            <div className="container" style={{ padding: '60px 15px' }}>
                <h1 style={{ color: '#002b49', marginBottom: '20px' }}>India Warehousing Show - Delhi 2017</h1>
                <div style={{ paddingBottom: '20px', color: '#777' }}>
                    <strong>Date:</strong> 01 January 2017 <br />
                    <strong>Location:</strong> Delhi
                </div>

                <img src={expoImage} alt="India Warehousing Show - Delhi 2017" style={{ maxWidth: '100%', marginBottom: '30px' }} />

                <div className="event-body">
                    <p style={{ lineHeight: '1.6', color: '#555' }}>
                        Detail content for India Warehousing Show - Delhi 2017 goes here.
                        We presented our comprehensive warehousing solutions at this key industry event.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DelhiExpo2017;
