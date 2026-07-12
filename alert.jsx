const Alert = ({ type = 'info', message, onClose }) => {
  if (!message) return null;
  return (
    <div className={`alert alert-${type} alert-dismissible d-flex align-items-center py-2`} role="alert">
      <span>{message}</span>
      {onClose && (
        <button type="button" className="btn-close" onClick={onClose}></button>
      )}
    </div>
  );
};

export default Alert;