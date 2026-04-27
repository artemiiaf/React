import React, { useState } from 'react'; 
import Display from '../components/Display';
import Button from '../components/Button';


const MainPage = () => {
  const [n, setN] = useState("");

  // Та самая функция, которую мы «отдадим» кнопкам
  const handleClick = (char: string) => {
    if (char === "C") {
      setN("");
    } else if (char === "=") {
      try {
        setN(String(new Function(`return ${n}`)()));
      } catch {
        setN("Ошибка");
      }
    } else {
      setN(prev => prev + char);
    }
  };

  const symbols = ["1","2","3","+","4","5","6","-","C","="];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Калькулятор</h1>
      <Display value={n} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 50px)" }}>
        {symbols.map((item) => (
          <Button 
            key={item} 
            text={item} 
            myFunc={handleClick}
          />
        ))}
      </div>
    </div>
  );
};

