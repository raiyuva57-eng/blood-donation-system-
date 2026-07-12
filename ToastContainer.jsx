import { useNotification } from '../context/NotificationContext';

const TYPE_CLASS = { info: 'bg-primary', success: 'bg-success', warning: 'bg-warning', danger: 'bg-danger' };

const ToastContainer = () => {
  const { toasts, dismissToast } = useNotification();

  return (
    <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 2000 }}>
      {toasts.map((t) => (
        <div key={t.id} className={`toast show text-white mb-2 ${TYPE_CLASS[t.type] || 'bg-dark'}`}>
          <div className="d-flex">
            <div className="toast-body">{t.message}</div>
            <button className="btn-close btn-close-white me-2 m-auto" onClick={() => dismissToast(t.id)}></button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;