import React from 'react';

interface IButtonProps {
  text: string;
  myFunc: (value: string) => void; 
}

const Button = ({ text, myFunc }: IButtonProps) => {
  const press = () => {
    myFunc(text);
  };

  return (
    <button onClick={press} style={buttonStyle}>
      {text}
    </button>
  );
};

const buttonStyle = {
  width: '40px',
  height: '40px',
  margin: '5px',
  cursor: 'pointer'
};

export default Button;


