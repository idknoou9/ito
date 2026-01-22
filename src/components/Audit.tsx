import { Clock, Shield, Filter, Download, Search } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { mockAuditLogs } from '../data/mockData';

interface AuditProps {
  onNavigate: (view: any, projectId?: string, itemId?: string) => void;
}

export function Audit({ onNavigate }: AuditProps) {
  const getActionColor = (action: string) => {
    if (action.includes('creó') || action.includes('subió')) return 'text-green-600 bg-green-50';
    if (action.includes('eliminó')) return 'text-red-600 bg-red-50';
    if (action.includes('editó') || action.includes('modificó')) return 'text-blue-600 bg-blue-50';
    return 'text-gray-600 bg-gray-50';
  };

  const handleAuditClick = (log: any) => {
    // Navegar según el tipo de acción
    if (log.module === 'Observaciones') {
      onNavigate('observations', log.projectId, log.itemId);
    } else if (log.module === 'Documentos') {
      onNavigate('documents', log.projectId, log.itemId);
    } else if (log.module === 'Visitas') {
      onNavigate('visits', log.projectId, log.itemId);
    } else if (log.module === 'RDI/RFI') {
      onNavigate('rdi', log.projectId, log.itemId);
    } else if (log.module === 'Estados de Pago') {
      onNavigate('payment-states', log.projectId, log.itemId);
    } else if (log.module === 'Protocolos') {
      onNavigate('quality', log.projectId, log.itemId);
    } else if (log.module === 'Usuarios') {
      onNavigate('users');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Auditoría</h1>
          <p className="text-sm text-gray-500 mt-1">Registro completo de actividades</p>
        </div>
        <Button variant="secondary" icon={<Download className="w-4 h-4" />}>
          Exportar logs
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar en logs..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Todos los proyectos</option>
            <option>Edificio Costanera Business</option>
            <option>Centro Logístico San Bernardo</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Todos los usuarios</option>
            <option>Carlos Mendoza</option>
            <option>Juan Pérez</option>
            <option>Ana Silva</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Todas las acciones</option>
            <option>Creación</option>
            <option>Modificación</option>
            <option>Eliminación</option>
            <option>Aprobación</option>
          </select>
          <input 
            type="date" 
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </Card>

      {/* Audit Logs */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha y hora
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Usuario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acción
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Entidad
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Proyecto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  IP
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockAuditLogs.map((log) => (
                <tr 
                  key={log.id} 
                  className="hover:bg-blue-50 cursor-pointer transition-colors"
                  onClick={() => handleAuditClick(log)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {log.timestamp}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={log.userAvatar}
                        alt={log.user}
                        className="w-8 h-8 rounded-full mr-2"
                      />
                      <span className="text-sm font-medium text-gray-900">{log.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded ${getActionColor(log.action)}`}>
                        {log.action}
                      </span>
                      <span className="text-sm text-gray-900">{log.target}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.module}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.ipAddress}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs">
                    <span className="text-gray-400 hover:text-blue-600">Click para ver →</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Audit Info */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Filter className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 mb-1">Trazabilidad completa</h3>
            <p className="text-sm text-gray-700">
              Todos los eventos quedan registrados con timestamp, usuario, IP y detalles de la acción. 
              Los logs son inmutables y se conservan según política de retención.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}