import { useState, useEffect } from "react";
import { useApiState } from "../../hooks/useApiState";
import Alert from "../../components/Alert";
import Loading from "../../components/Loading";
import "../../styles/GlobalStyles.css";

export default function MiPlanilla() {
  const [planilla, setPlanilla] = useState(null);
  const { loading, error, executeApiCall } = useApiState();

  const cargarPlanilla = async () => {
    try {
      // Aquí iría la llamada real a la API
      // const data = await executeApiCall(obtenerPlanillaOperario, "Error al cargar planilla.");
      // setPlanilla(data);
      
      // Datos de ejemplo mientras no hay API real
      setPlanilla({
        id: 1,
        fecha: "2024-01-15",
        turno: "turno_1",
        selladora: "Selladora 01",
        ordenes: [
          { id: 1, referencia: "BOL-001", cantidad: 100, completado: 80 },
          { id: 2, referencia: "BOL-002", cantidad: 150, completado: 150 }
        ]
      });
    } catch {
      // El error ya es manejado por useApiState
    }
  };

  useEffect(() => { cargarPlanilla(); }, []);

  if (loading) return <Loading tipo="spinner" texto="Cargando planilla..." className="h-64" />;
  if (error) return <Alert tipo="error">{error}</Alert>;

  return (
    <div className="page-container">
      <div className="card mb-6">
        <div className="card-header">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 rounded-lg p-2">
              <span className="text-lg">📋</span>
            </div>
            <div>
              <p className="text-xs text-blue-200 uppercase tracking-wide font-semibold">Mi Planilla</p>
              <p className="text-white font-bold">Producción asignada</p>
            </div>
          </div>
        </div>
        <div className="card-body">
          {planilla ? (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-sm text-gray-500">Fecha</p>
                  <p className="font-semibold">{planilla.fecha}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500">Turno</p>
                  <p className="font-semibold">{planilla.turno}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500">Selladora</p>
                  <p className="font-semibold">{planilla.selladora}</p>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Órdenes asignadas</h3>
                <div className="space-y-2">
                  {planilla.ordenes.map((orden) => (
                    <div key={orden.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{orden.referencia}</p>
                        <p className="text-sm text-gray-500">Cantidad: {orden.cantidad}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Completado</p>
                        <p className="font-semibold text-green-600">{orden.completado}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No tienes planilla asignada para hoy</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}