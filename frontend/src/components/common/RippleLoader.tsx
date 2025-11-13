import React from 'react';

interface RippleLoaderProps {
  color?: string;
  size?: number;
}

const RippleLoader: React.FC<RippleLoaderProps> = ({ color = '#f97316', size = 80 }) => {
  const style = {
    color,
    width: `${size}px`,
    height: `${size}px`,
  };

  return (
    <div className="lds-ripple" style={style}>
      <div></div>
      <div></div>
    </div>
  );
};

export default RippleLoader;
