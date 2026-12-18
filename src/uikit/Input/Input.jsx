import './Input.css';

export const Input = ({ label, error, ...props }) => (
  <label className="ui-input">
    {label && <span className="ui-input__label">{label}</span>}
    <input className="ui-input__field" {...props} />
    {error && <span className="ui-input__error">{error}</span>}
  </label>
);
