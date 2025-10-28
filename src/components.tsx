// src/components.tsx
/** @jsx createElement */

import { createElement, ComponentProps } from './jsx-runtime';

// Card component
interface CardProps extends ComponentProps {
  title?: string;
  className?: string;
  onClick?: (event: MouseEvent) => void;
}

const Card = (props: CardProps) => {
  const { title, children, className = '', onClick, ...restProps } = props;
  
  return (
    <div className={`card ${className}`} onClick={onClick} {...restProps}>
      {title && <div className="card-title">{title}</div>}
      <div className="card-content">{children}</div>
      <style>{`
        .card {
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          padding: 20px;
          margin: 10px;
          transition: all 0.3s ease;
        }
        .card:hover {
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          transform: translateY(-2px);
        }
        .card-title {
          font-size: 1.5em;
          font-weight: bold;
          margin-bottom: 15px;
          color: #333;
          border-bottom: 2px solid #4CAF50;
          padding-bottom: 10px;
        }
        .card-content {
          color: #666;
          line-height: 1.6;
        }
      `}</style>
    </div>
  );
};

// Modal component
interface ModalProps extends ComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

const Modal = (props: ModalProps) => {
  const { isOpen, onClose, title, children } = props;
  
  // Return null if not open
  if (!isOpen) {
    return null as any;
  }
  
  const handleOverlayClick = (e: MouseEvent) => {
    if ((e.target as HTMLElement).className === 'modal-overlay') {
      onClose();
    }
  };
  
  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          {title && <h2>{title}</h2>}
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
        <style>{`
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
          }
          .modal-content {
            background: white;
            border-radius: 8px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow: auto;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            animation: modalSlideIn 0.3s ease;
          }
          @keyframes modalSlideIn {
            from {
              transform: translateY(-50px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px;
            border-bottom: 1px solid #ddd;
          }
          .modal-header h2 {
            margin: 0;
            color: #333;
          }
          .modal-close {
            background: none;
            border: none;
            font-size: 2em;
            cursor: pointer;
            color: #999;
            transition: color 0.3s;
            padding: 0;
            width: 30px;
            height: 30px;
            line-height: 30px;
          }
          .modal-close:hover {
            color: #333;
          }
          .modal-body {
            padding: 20px;
          }
        `}</style>
      </div>
    </div>
  );
};

// Form component
interface FormProps extends ComponentProps {
  onSubmit: (event: Event) => void;
  className?: string;
}

const Form = (props: FormProps) => {
  const { onSubmit, children, className = '', ...restProps } = props;
  
  const handleSubmit = (e: Event) => {
    e.preventDefault();
    onSubmit(e);
  };
  
  return (
    <form className={`form ${className}`} onSubmit={handleSubmit} {...restProps}>
      {children}
      <style>{`
        .form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
      `}</style>
    </form>
  );
};

// Input component
interface InputProps extends ComponentProps {
  type?: string;
  value: string;
  onChange?: (event: Event) => void;
  onInput?: (event: Event) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean;
}

const Input = (props: InputProps) => {
  const { 
    type = 'text', 
    value, 
    onChange, 
    onInput,
    placeholder = '', 
    className = '', 
    disabled = false,
    required = false,
    ...restProps 
  } = props;
  
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      onInput={onInput}
      placeholder={placeholder}
      className={`input ${className}`}
      disabled={disabled}
      required={required}
      {...restProps}
      style={{
        padding: '10px 15px',
        fontSize: '1em',
        border: '2px solid #ddd',
        borderRadius: '5px',
        outline: 'none',
        transition: 'border-color 0.3s',
        width: '100%',
        boxSizing: 'border-box'
      }}
    />
  );
};

// Button component (reusable)
interface ButtonProps extends ComponentProps {
  onClick?: (event: MouseEvent) => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
}

const Button = (props: ButtonProps) => {
  const { 
    onClick, 
    children, 
    className = '', 
    disabled = false,
    type = 'button',
    variant = 'primary',
    ...restProps 
  } = props;
  
  const variantColors = {
    primary: '#2196F3',
    secondary: '#757575',
    success: '#4CAF50',
    danger: '#f44336'
  };
  
  const color = variantColors[variant];
  
  return (
    <button 
      type={type}
      onClick={onClick} 
      className={`button ${className}`}
      disabled={disabled}
      {...restProps}
      style={{
        padding: '10px 20px',
        fontSize: '1em',
        border: 'none',
        borderRadius: '5px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        background: disabled ? '#ccc' : color,
        color: 'white',
        transition: 'all 0.3s ease',
        opacity: disabled ? 0.6 : 1
      }}
    >
      {children}
    </button>
  );
};

// Select component
interface SelectProps extends ComponentProps {
  value: string;
  onChange: (event: Event) => void;
  options: Array<{ value: string; label: string }>;
  className?: string;
  disabled?: boolean;
}

const Select = (props: SelectProps) => {
  const { value, onChange, options, className = '', disabled = false, ...restProps } = props;
  
  return (
    <select
      value={value}
      onChange={onChange}
      className={`select ${className}`}
      disabled={disabled}
      {...restProps}
      style={{
        padding: '10px 15px',
        fontSize: '1em',
        border: '2px solid #ddd',
        borderRadius: '5px',
        outline: 'none',
        cursor: 'pointer',
        background: 'white',
        width: '100%'
      }}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export { Card, Modal, Form, Input, Button, Select };

