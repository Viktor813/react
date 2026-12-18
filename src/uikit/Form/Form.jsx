import './Form.css';

export const Form = ({ onSubmit, children }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(e);
  };

  return (
    <form className="ui-form" onSubmit={handleSubmit}>
      {children}
    </form>
  );
};
