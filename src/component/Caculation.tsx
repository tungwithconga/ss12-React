import React from 'react';
const Calculation: React.FC = () => {
  const add = (a: number, b: number): number => a + b;
  const subtract = (a: number, b: number): number => a - b;
  const multiply = (a: number, b: number): number => a * b;
  const divide = (a: number, b: number): number => {
    if (b === 0) return NaN;
    return a / b;
  };
  const num1 = 10;
  const num2 = 5;
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2> Kết quả tính toán</h2>
      <ul>
        <li> Cộng {num1} + {num2} = {add(num1, num2)}</li>
        <li> Trừ {num1} - {num2} = {subtract(num1, num2)}</li>
        <li> Nhân {num1} × {num2} = {multiply(num1, num2)}</li>
        <li> Chia {num1} ÷ {num2} = {divide(num1, num2)}</li>
      </ul>
    </div>
  );
};

export default Calculation;