import React from 'react';

const UserDashboard = () => {
    const dashboardStyle = {
        textAlign: 'center',
        padding: '2rem',
        backgroundColor: '#fff',
        borderRadius: '0.75rem',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        maxWidth: '600px',
        margin: '2rem auto'
    };

    return (
        <div style={dashboardStyle}>
            <h1>User Dashboard</h1>
            <p>Welcome to your personal dashboard! Only logged-in users can see this page.</p>
        </div>
    );
};

export default UserDashboard;