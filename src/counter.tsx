// src/counter.tsx
/** @jsx createElement */

import { createElement, useState, ComponentProps } from './jsx-runtime';

// ButtonProps interface
interface ButtonProps extends ComponentProps {
  onClick?: (event: MouseEvent) => void;
  className?: string;
  disabled?: boolean;
}

// Button component
const Button = (props: ButtonProps) => {
  const { onClick, children, className = '', disabled = false, ...restProps } = props;
  
  return (
    <button 
      onClick={onClick} 
      className={`btn ${className}`}
      disabled={disabled}
      {...restProps}
    >
      {children}
    </button>
  );
};

// CounterProps interface
interface CounterProps extends ComponentProps {
  initialCount?: number;
  step?: number;
}

// Counter component
const Counter = (props: CounterProps) => {
  const { initialCount = 0, step = 1 } = props;
  
  // STEP 1: Use useState for count value
  const [getCount, setCount] = useState<number>(initialCount);
  
  // STEP 2: Create increment, decrement, reset functions
  const increment = () => {
    const current = getCount();
    setCount(current + step);
  };
  
  const decrement = () => {
    const current = getCount();
    setCount(current - step);
  };
  
  const reset = () => {
    setCount(initialCount);
  };
  
  // STEP 3: Return JSX structure
  return (
    <div className="counter">
      <h2>Count: {getCount()}</h2>
      <div className="buttons">
        <Button onClick={increment} className="btn-primary">+</Button>
        <Button onClick={decrement} className="btn-secondary">-</Button>
        <Button onClick={reset} className="btn-danger">Reset</Button>
      </div>
      <style>{`
        .counter {
          text-align: center;
          padding: 20px;
          border: 2px solid #333;
          border-radius: 8px;
          max-width: 400px;
          margin: 20px auto;
          background: #f5f5f5;
        }
        .counter h2 {
          font-size: 2em;
          color: #333;
          margin-bottom: 20px;
        }
        .buttons {
          display: flex;
          gap: 10px;
          justify-content: center;
        }
        .btn {
          padding: 10px 20px;
          font-size: 1.2em;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .btn:hover {
          transform: scale(1.05);
          box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }
        .btn:active {
          transform: scale(0.95);
        }
        .btn-primary {
          background: #4CAF50;
          color: white;
        }
        .btn-secondary {
          background: #2196F3;
          color: white;
        }
        .btn-danger {
          background: #f44336;
          color: white;
        }
      `}</style>
    </div>
  );
};

// Export Counter component
export { Counter, Button };

