import React, { useState, useEffect } from 'react';
import moment from 'moment';

const WelcomeGreeting = ({ user }) => {
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good Morning');
    } else if (hour < 17) {
      setGreeting('Good Afternoon');
    } else {
      setGreeting('Good Evening');
    }
  }, []);

  // Get first name from full name
  const firstName = user?.fullName?.split(' ')[0] || 'User';

  return (
    <div className="flex items-center gap-4 mb-6 animate-fadeIn">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          {greeting}, {firstName}! 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {moment().format('dddd, MMMM Do YYYY')}
        </p>
      </div>
    </div>
  );
};

export default WelcomeGreeting;
