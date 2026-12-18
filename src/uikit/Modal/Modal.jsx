import './Modal.css';

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="ui-modal-backdrop" onClick={onClose}>
      <div className="ui-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ui-modal__header">
          <h3>{title}</h3>
          <button className="ui-modal__close" onClick={onClose}>×</button>
        </div>
        <div className="ui-modal__body">{children}</div>
      </div>
    </div>
  );
};
