import { useState } from 'react';
import { Plus, FileBarChart, Download, Eye, Share2, FileText } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockReports } from '../data/mockData';

export function Reports() {
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Informe Semanal': return 'bg-blue-100 text-blue-700';
      case 'Informe Mensual': return 'bg-purple-100 text-purple-700';
      case 'Informe Fotográfico': return 'bg-green-100 text-green-700';
      case 'Informe de Calidad': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Informes</h1>
          <p className="text-sm text-gray-500 mt-1">{mockReports.length} informes generados</p>
        </div>
        <Button 
          variant="primary" 
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowGenerateModal(true)}
        >
          Generar informe
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Semanales', count: mockReports.filter(r => r.type === 'Informe Semanal').length, color: 'text-blue-600' },
          { label: 'Mensuales', count: mockReports.filter(r => r.type === 'Informe Mensual').length, color: 'text-purple-600' },
          { label: 'Fotográficos', count: mockReports.filter(r => r.type === 'Informe Fotográfico').length, color: 'text-green-600' },
          { label: 'Calidad', count: mockReports.filter(r => r.type === 'Informe de Calidad').length, color: 'text-yellow-600' },
        ].map((stat, i) => (
          <Card key={i} className="p-4">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className={`text-2xl font-semibold ${stat.color} mt-1`}>{stat.count}</p>
          </Card>
        ))}
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {mockReports.map((report) => (
          <Card key={report.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`px-2.5 py-1 rounded-full text-sm font-medium ${getTypeColor(report.type)}`}>
                    {report.type}
                  </span>
                  <h3 className="font-semibold text-gray-900">{report.name}</h3>
                  {report.requiresSignature && (
                    <Badge variant={report.status === 'Firmado' ? 'success' : 'warning'} size="sm">
                      {report.status}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600">{report.projectName}</p>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-gray-500">{report.createdDate}</p>
                <p className="text-sm text-gray-500">{report.size}</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-2">Secciones incluidas:</p>
              <div className="flex flex-wrap gap-2">
                {report.sections.map((section, i) => (
                  <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {section}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" icon={<Eye className="w-4 h-4" />}>
                Ver
              </Button>
              <Button variant="secondary" size="sm" icon={<Download className="w-4 h-4" />}>
                Descargar PDF
              </Button>
              {!report.requiresSignature && (
                <Button variant="ghost" size="sm" icon={<Share2 className="w-4 h-4" />}>
                  Compartir con externos
                </Button>
              )}
              {report.requiresSignature && report.status !== 'Firmado' && (
                <Button variant="primary" size="sm">
                  Solicitar firmas
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Generate Report Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Generar nuevo informe</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de informe
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Informe Semanal</option>
                    <option>Informe Mensual</option>
                    <option>Informe Fotográfico</option>
                    <option>Informe de Calidad</option>
                    <option>Resumen Ejecutivo</option>
                    <option>Informe Personalizado</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha inicio
                    </label>
                    <input 
                      type="date" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha término
                    </label>
                    <input 
                      type="date" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Secciones a incluir
                  </label>
                  <div className="space-y-2">
                    {[
                      'Resumen ejecutivo',
                      'Avance físico',
                      'Observaciones',
                      'RDI / RFI',
                      'Fotografías',
                      'Estados de pago',
                      'Cambios / Aumentos',
                      'Próximas actividades'
                    ].map((section, i) => (
                      <label key={i} className="flex items-center gap-2">
                        <input 
                          type="checkbox" 
                          defaultChecked={i < 5}
                          className="rounded border-gray-300"
                        />
                        <span className="text-sm text-gray-700">{section}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Plantilla
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Plantilla estándar ITO</option>
                    <option>Plantilla mandante</option>
                    <option>Plantilla resumida</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
                <Button 
                  variant="secondary" 
                  onClick={() => setShowGenerateModal(false)}
                >
                  Cancelar
                </Button>
                <Button 
                  variant="primary"
                  onClick={() => {
                    setShowGenerateModal(false);
                    // Aquí iría la lógica de generación
                  }}
                >
                  Generar informe
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
