import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Info } from 'lucide-react';

export default function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle size={18} color="#16a34a" />;
      case 'danger':
        return <XCircle size={18} color="#dc2626" />;
      default:
        return <Info size={18} color="#3b82f6" />;
    }
  };

  return (
    <div className={`toast ${type}`}>
      {getIcon()}
      <span>{message}</span>
    </div>
  );
}
