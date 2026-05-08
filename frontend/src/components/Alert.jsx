import React from 'react';

/**
 * Componente de alerta reutilizable para toda la aplicación
 * Soporta diferentes tipos: error, success, warning, info
 */
const Alert = ({ 
  tipo = 'error', 
  children, 
  className = '', 
  icon = true,
  dismissible = false,
  onDismiss 
}) => {
  const baseStyles = 'px-4 py-3 rounded-xl mb-4 text-sm flex items-center gap-2 border';
  
  const tipoStyles = {
    error: 'bg-red-50 border-red-200 text-red-700',
    success: 'bg-green-50 border-green-300 text-green-800 px-5 py-4 shadow-sm',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800'
  };

  const iconos = {
    error: '⚠️',
    success: '✅',
    warning: '⚡',
    info: 'ℹ️'
  };

  const finalClassName = `${baseStyles} ${tipoStyles[tipo]} ${className}`;

  return (
    <div className={finalClassName}>
      {icon && <span className="text-lg">{iconos[tipo]}</span>}
      <div className="flex-1">{children}</div>
      {dismissible && onDismiss && (
        <button 
          onClick={onDismiss}
          className="ml-2 text-gray-400 hover:text-gray-600 text-xl leading-none"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Alert;
