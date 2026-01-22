import { useState } from 'react';
import { FileText, Plus, Eye, Download, Upload, CheckCircle, Clock } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

const mockSets = [
  {
    id: '1',
    name: 'Entrega Planos Estructurales - Enero 2026',
    date: '2026-01-12',
    issuer: 'Calculista López y Asociados',
    recipient: 'ITO + Contratista',
    purpose: 'Para construcción',
    status: 'Vigente',
    sheets: [
      { code: 'E-01', title: 'Planta Fundaciones', discipline: 'EST', revision: 'R06', status: 'Vigente', date: '2026-01-12' },
      { code: 'E-02', title: 'Planta Losa Piso 1', discipline: 'EST', revision: 'R06', status: 'Vigente', date: '2026-01-12' },
      { code: 'E-03', title: 'Planta Losa Piso 2-8', discipline: 'EST', revision: 'R06', status: 'Vigente', date: '2026-01-12' },
      { code: 'E-04', title: 'Detalles Vigas', discipline: 'EST', revision: 'R06', status: 'Vigente', date: '2026-01-12' },
      { code: 'E-05', title: 'Detalles Columnas', discipline: 'EST', revision: 'R06', status: 'Vigente', date: '2026-01-12' },
      { code: 'E-06', title: 'Escaleras Tipo', discipline: 'EST', revision: 'R06', status: 'Vigente', date: '2026-01-12' },
      { code: 'E-07', title: 'Planilla de Pilotes', discipline: 'EST', revision: 'R05', status: 'Reemplazado', date: '2025-12-15' },
      { code: 'E-08', title: 'Detalles Enfierradura', discipline: 'EST', revision: 'R06', status: 'Vigente', date: '2026-01-12' }
    ]
  },
  {
    id: '2',
    name: 'Entrega Planos Arquitectura - Diciembre 2025',
    date: '2025-12-20',
    issuer: 'Arquitectos Asociados',
    recipient: 'ITO + Contratista + Mandante',
    purpose: 'Para revisión',
    status: 'Reemplazado',
    sheets: [
      { code: 'A-01', title: 'Plantas Generales', discipline: 'ARQ', revision: 'R05', status: 'Reemplazado', date: '2025-12-20' },
      { code: 'A-02', title: 'Elevaciones', discipline: 'ARQ', revision: 'R05', status: 'Reemplazado', date: '2025-12-20' },
      { code: 'A-03', title: 'Cortes', discipline: 'ARQ', revision: 'R05', status: 'Reemplazado', date: '2025-12-20' }
    ]
  }
];

export function Planos() {
  const [viewMode, setViewMode] = useState<'vigente' | 'historial'>('vigente');
  const [selectedSet, setSelectedSet] = useState<any>(mockSets[0]);

  const filteredSets = viewMode === 'vigente' 
    ? mockSets.filter(s => s.status === 'Vigente')
    : mockSets;

  const filteredSheets = selectedSet?.sheets.filter((sheet: any) => 
    viewMode === 'vigente' ? sheet.status === 'Vigente' : true
  ) || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Planos</h1>
          <p className="text-sm text-gray-500 mt-1">
            Sets de entrega • Revisiones controladas • Sistema de vigencia
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('vigente')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                viewMode === 'vigente'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Vigente
            </button>
            <button
              onClick={() => setViewMode('historial')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                viewMode === 'historial'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Historial
            </button>
          </div>
          <Button variant="primary" icon={<Plus className="w-4 h-4" />}>
            Nuevo set
          </Button>
        </div>
      </div>

      {/* Sets de entrega */}
      <Card className="p-4">
        <h3 className="font-semibold text-gray-900 mb-4">Sets de entrega</h3>
        <div className="space-y-2">
          {filteredSets.map((set) => (
            <button
              key={set.id}
              onClick={() => setSelectedSet(set)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedSet?.id === set.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <h4 className="font-medium text-gray-900">{set.name}</h4>
                    <Badge variant={set.status === 'Vigente' ? 'success' : 'neutral'} size="sm">
                      {set.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm ml-8">
                    <div>
                      <span className="text-gray-500">Fecha:</span>
                      <span className="ml-2 text-gray-900">{set.date}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Emisor:</span>
                      <span className="ml-2 text-gray-900">{set.issuer}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Destinatario:</span>
                      <span className="ml-2 text-gray-900">{set.recipient}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Motivo:</span>
                      <span className="ml-2 text-gray-900">{set.purpose}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">{set.sheets.length} láminas</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Detalle del set seleccionado */}
      {selectedSet && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{selectedSet.name}</h3>
              <p className="text-sm text-gray-500 mt-1">
                {filteredSheets.length} láminas {viewMode === 'vigente' ? 'vigentes' : 'en total'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {selectedSet.status === 'Vigente' && (
                <Button variant="secondary" size="sm">
                  Enviar a Entregas
                </Button>
              )}
              <Button variant="secondary" size="sm" icon={<Upload className="w-4 h-4" />}>
                Subir nueva revisión
              </Button>
            </div>
          </div>

          {/* Tabla de láminas */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Código</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Título</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Disc.</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revisión</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredSheets.map((sheet: any, idx: number) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <span className="font-mono text-sm font-medium text-gray-900">{sheet.code}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{sheet.title}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-medium px-2 py-1 rounded bg-purple-100 text-purple-700">
                        {sheet.discipline}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-sm text-gray-900">{sheet.revision}</span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={sheet.status === 'Vigente' ? 'success' : 'neutral'} size="sm">
                        {sheet.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{sheet.date}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 hover:bg-gray-100 rounded" title="Ver">
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1.5 hover:bg-gray-100 rounded" title="Descargar">
                          <Download className="w-4 h-4 text-gray-600" />
                        </button>
                        {sheet.status === 'Vigente' && (
                          <button className="p-1.5 hover:bg-gray-100 rounded" title="Comparar revisiones">
                            <FileText className="w-4 h-4 text-gray-600" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedSet.status === 'Vigente' && (
            <div className="mt-6 flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-green-900">Set vigente - Aprobado para construcción</p>
                  <p className="text-xs text-green-700">Este set está marcado como la versión activa del proyecto</p>
                </div>
              </div>
            </div>
          )}

          {selectedSet.status === 'Reemplazado' && (
            <div className="mt-6 flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Set histórico - Reemplazado</p>
                  <p className="text-xs text-gray-600">Este set fue reemplazado por una versión más reciente</p>
                </div>
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
