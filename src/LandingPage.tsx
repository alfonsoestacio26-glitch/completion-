import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  return (
    <div className="landing-container">
      <div className="content">
        <div className="left-section">
          <h1 className="title">Jose Alfonso Conference</h1>
          <p className="subtitle">Plan your next major event with us!</p>
          <Link to="/products" className="get-started-btn">Get Started</Link>
        </div>

        <div className="right-section">
          <p>
            Welcome to <strong>BudgetEase Solutions</strong>, your trusted partner in simplifying budget management and financial solutions. At BudgetEase, we understand the importance of effective budget planning and strive to provide intuitive, user-friendly solutions to meet the diverse needs of our clients.
          </p>
          <p>
            With a commitment to efficiency and innovation, we empower individuals and businesses to take control of their finances and achieve their goals with ease.
          </p>
          <p>
            At BudgetEase Solutions, our mission is to make budgeting effortless and accessible for everyone. Whether you’re a small business owner, a busy professional, or an individual looking to manage your personal finances, we offer tailored solutions to streamline your budgeting process.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
