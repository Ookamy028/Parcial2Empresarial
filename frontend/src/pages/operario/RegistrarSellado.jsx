import { useState } from "react";
import { useApiState } from "../../hooks/useApiState";
import Alert from "../../components/Alert";
import Loading from "../../components/Loading";
import "../../styles/GlobalStyles.css";

export default function RegistrarSellado() {
  const [formulario, setFormulario] = useState({
    ordenId: "",
    codigoRollo: "",
    cantidad: "",
    horaInicio: "",
    horaFin: "",
  });
  
  const { loading, success, error, setSuccess, setError, executeApiCall } = useApiState();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formulario.ordenId || !formulario.codigoRollo || !formulario.cantidad) {
      setError("Todos los campos son obligatorios");
      return;
    }

    try {
      // Aquí iría la llamada real a la API
      // await executeApiCall(registrarSellado, "Error al registrar sellado.");
      
      // Simulación de éxito
      setSuccess("Sellado registrado correctamente");
      setFormulario({
        ordenId: "",
        codigoRollo: "",
        cantidad: "",
        horaInicio: "",
        horaFin: "",
      });
    } catch {
      // El error ya es manejado por useApiState
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <div className="card-header">
          <div className="flex items-center gap-3">
            <div className="bg-green-600 rounded-lg p-2">
              <span className="text-lg">📝</span>
            </div>
            <div>
              <p className="text-xs text-green-200 uppercase tracking-wide font-semibold">Producción</p>
              <p className="text-white font-bold">Registrar Sellado</p>
            </div>
          </div>
        </div>
        
        <div className="card-body">
          {success && <Alert tipo="success">{success}</Alert>}
          {error && <Alert tipo="error">{error}</Alert>}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Orden de Producción
                </label>
                <input
                  type="text"
                  name="ordenId"
                  value={formulario.ordenId}
                  onChange={handleChange}
                  className="input"
                  placeholder="ID de la orden"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Código de Rollo
                </label>
                <input
                  type="text"
                  name="codigoRollo"
                  value={formulario.codigoRollo}
                  onChange={handleChange}
                  className="input"
                  placeholder="Código del rollo"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cantidad Producida
                </label>
                <input
                  type="number"
                  name="cantidad"
                  value={formulario.cantidad}
                  onChange={handleChange}
                  className="input"
                  placeholder="Cantidad"
                  min="1"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Hora Inicio
                </label>
                <input
                  type="time"
                  name="horaInicio"
                  value={formulario.horaInicio}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Hora Fin
                </label>
                <input
                  type="time"
                  name="horaFin"
                  value={formulario.horaFin}
                  onChange={handleChange}
                  className="input"
                />
              </div>
            </div>
            
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
              >
                {loading ? (
                  <>
                    <Loading tipo="dots" size="small" />
                    Registrando...
                  </>
                ) : (
                  "📝 Registrar Sellado"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}