import React from 'react';

/**
 * Componente de loading reutilizable con diferentes variantes
 */
const Loading = ({ 
  tipo = 'spinner', 
  texto = 'Cargando...', 
  className = '',
  overlay = false,
  size = 'medium' 
}) => {
  const sizeStyles = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  const renderSpinner = () => (
    <div className={`animate-spin rounded-full border-2 border-gray-300 border-t-blue-600 ${sizeStyles[size]}`} />
  );

  const renderDots = () => (
    <div className="flex gap-1">
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
    </div>
  );

  const renderPulse = () => (
    <div className="flex gap-2">
      <div className="w-3 h-8 bg-blue-600 rounded animate-pulse" />
      <div className="w-3 h-8 bg-blue-600 rounded animate-pulse" style={{ animationDelay: '200ms' }} />
      <div className="w-3 h-8 bg-blue-600 rounded animate-pulse" style={{ animationDelay: '400ms' }} />
    </div>
  );

  const renderContent = () => {
    const content = (
      <div className={`flex flex-col items-center gap-3 ${className}`}>
        {tipo === 'spinner' && renderSpinner()}
        {tipo === 'dots' && renderDots()}
        {tipo === 'pulse' && renderPulse()}
        {texto && <span className="text-gray-600 text-sm font-medium">{texto}</span>}
      </div>
    );

    if (overlay) {
      return (
        <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
          {content}
        </div>
      );
    }

    return content;
  };

  return renderContent();
};

export default Loading;
