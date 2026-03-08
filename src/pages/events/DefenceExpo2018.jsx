import React, { useEffect } from 'react';
import expoImage from '../../assets/images/awards-1.jpg'; // Reuse placeholder

const DefenceExpo2018 = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="event-detail-page">
            <div className="container" style={{ padding: '60px 15px' }}>
                <h1 style={{ color: '#002b49', marginBottom: '20px' }}>Defence Expo 2018</h1>
                <div style={{ paddingBottom: '20px', color: '#777' }}>
                    <strong>Date:</strong> 11 April 2018 <br />
                    <strong>Location:</strong> Chennai
                </div>

                <img src={expoImage} alt="Defence Expo 2018" style={{ maxWidth: '100%', marginBottom: '30px' }} />

                <div className="event-body">
                    <p style={{ lineHeight: '1.6', color: '#555' }}>
                        Detail content for Defence Expo 2018 goes here.
                        As per the user request, this is the dedicated page for the event.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DefenceExpo2018;
