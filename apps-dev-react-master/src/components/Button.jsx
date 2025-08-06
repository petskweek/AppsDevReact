import React from 'react';

const Button = () => {
  const handleClick = () => {
    window.open('https://www.facebook.com/patlamayan', '_blank');
  };

  return <button onClick={handleClick}>Go to Facebook</button>;
};

export default Button;
