import { useEffect } from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

export default function Notification({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`notification ${type}`}>
      {type === 'success'
        ? <CheckCircle size={18} color="#5CB85C" />
        : <AlertCircle size={18} color="#CC1016" />
      }
      <span style={{ flex: 1 }}>{message}</span>
      <button onClick={onClose}><X size={14} /></button>
    </div>
  );
}
