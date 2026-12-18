import './Button.css';

export const Button = ({ children, variant = 'primary', ...props }) => (
  <button className={`ui-btn ui-btn--${variant}`} {...props}>
    {children}
  </button>
);
