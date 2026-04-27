import React from 'react';


interface IDisplayProps {
  value: string;
}

const Display = ({ value }: IDisplayProps) => {
  return (
    <div style={displayStyle}>
      {value || '0'}
    </div>
  );
};

const displayStyle: React.CSSProperties = {
  background: '#222',
  color: '#0f0',
  padding: '20px',
  textAlign: 'right',
  fontSize: '2rem',
  fontFamily: 'monospace', 
  marginBottom: '10px',
  borderRadius: '4px'
};

export default Display;
