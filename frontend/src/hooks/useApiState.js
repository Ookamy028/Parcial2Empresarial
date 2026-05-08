import { useState, useCallback } from 'react';

/**
 * Hook personalizado para manejar estados comunes de API
 * Centraliza el manejo de loading, errores y mensajes de éxito
 */
export const useApiState = (initialState = {}) => {
  const [loading, setLoading] = useState(initialState.loading || false);
  const [error, setError] = useState(initialState.error || '');
  const [success, setSuccess] = useState(initialState.success || '');

  const resetState = useCallback(() => {
    setError('');
    setSuccess('');
  }, []);

  const executeApiCall = useCallback(async (apiCall, errorMessage = 'Error en la operación') => {
    try {
      setLoading(true);
      resetState();
      const result = await apiCall();
      return result;
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.response?.data?.mensaje || err.message || errorMessage;
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [resetState]);

  const setSuccessMessage = useCallback((message) => {
    setSuccess(message);
    setError(''); // Limpiar error cuando hay éxito
  }, []);

  const setErrorMessage = useCallback((message) => {
    setError(message);
    setSuccess(''); // Limpiar éxito cuando hay error
  }, []);

  return {
    loading,
    error,
    success,
    setLoading,
    setError: setErrorMessage,
    setSuccess: setSuccessMessage,
    resetState,
    executeApiCall
  };
};
