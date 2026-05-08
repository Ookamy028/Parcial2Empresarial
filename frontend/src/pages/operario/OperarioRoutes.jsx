import { Routes, Route, Link, Navigate } from "react-router-dom";
import {
  ClipboardList,
  FileText,
  Wrench,
  ArrowRight,
  Factory,
  Activity,
  Zap,
  ListOrdered,
} from "lucide-react";

import MiPlanilla from "./MiPlanilla";
import RegistrarSellado from "./RegistrarSellado";
import "../../styles/GlobalStyles.css";

const modules = [
  {
    to: "mi-planilla",
    icon: ClipboardList,
    title: "Mi Planilla",
    description:
      "Consulta tu planilla de producción asignada para el turno actual con las órdenes y cantidades programadas.",
    tag: "Producción",
    cta: "Ver planilla",
  },
  {
    to: "registrar-sellado",
    icon: FileText,
    title: "Registrar Sellado",
    description:
      "Registra el sellado de rollos, cantidades producidas y tiempos de producción para cada orden asignada.",
    tag: "Registro",
    cta: "Registrar producción",
  },
];

function OperarioHome() {
  return (
    <div className="page-container">
      <div className="card mb-6">
        <div className="card-header" style={{
          background: 'linear-gradient(135deg, #059669 0%, #047857 40%, #065f46 75%, #064e3b 100%)',
        }}>
          <div className="flex items-center gap-3">
            <div className="bg-green-600 rounded-lg p-2">
              <Factory size={20} className="text-white" />
            </div>
            <div>
              <p className="text-xs text-green-200 uppercase tracking-wide font-semibold">Panel Operativo</p>
              <p className="text-white font-bold text-xl">Operario de Producción</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="flex items-center gap-3">
            <div className="bg-green-600 rounded-lg p-2">
              <Wrench size={16} className="text-white" />
            </div>
            <h2 className="text-green-800 font-semibold">Módulos Operativos</h2>
          </div>
        </div>

        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((modulo) => {
              const Icono = modulo.icon;

              return (
                <Link
                  key={modulo.to}
                  to={modulo.to}
                  className="card hover:shadow-lg transition-all duration-200 border-green-200"
                >
                  <div className="card-body">
                    <div className="flex items-start justify-between mb-4">
                      <div className="bg-green-100 rounded-lg p-3">
                        <Icono size={24} className="text-green-600" />
                      </div>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                        {modulo.tag}
                      </span>
                    </div>

                    <h3 className="font-bold text-lg mb-2 text-gray-800">{modulo.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{modulo.description}</p>

                    <div className="flex items-center justify-between">
                      <span className="text-green-600 font-semibold text-sm">{modulo.cta}</span>
                      <ArrowRight size={16} className="text-green-600" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <div className="card-body">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 rounded-lg p-3">
              <Activity size={20} className="text-green-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">Estado del Operario</p>
              <p className="text-sm text-gray-600">Conectado y listo para producción</p>
            </div>
            <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold text-sm">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Activo
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OperarioRoutes() {
  return (
    <Routes>
      <Route path="/" element={<OperarioHome />} />
      <Route path="mi-planilla" element={<MiPlanilla />} />
      <Route path="registrar-sellado" element={<RegistrarSellado />} />
      <Route path="*" element={<Navigate to="/operario" />} />
    </Routes>
  );
}

export default OperarioRoutes;
