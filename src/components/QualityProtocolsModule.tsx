import { useState } from 'react';
import { CheckSquare, Plus, Eye, FileText, Play, CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

const mockTemplates = [
  { id: '1', name: 'Hormigonado de elementos', sections: 3, items: 12, active: true },
  { id: '2', name: 'Compactación de terreno', sections: 2, items: 8, active: true },
  { id: '3', name: 'Prueba hidráulica instalaciones', sections: 4, items: 15, active: true },
  { id: '4', name: 'Inspección soldaduras', sections: 3, items: 10, active: true },
  { id: '5', name: 'Control topográfico', sections: 2, items: 9, active: true }
];

const mockExecutions = [
  {
    id: '1',
    code: 'PROT-045',
    template: 'Hormigonado de elementos',
    workItem: 'Losa Piso 8 - Torre A',
    stage: 'Obra Gruesa',
    location: 'Torre A / Piso 8',
    date: '2026-01-10',
    result: 'Aprobado',
    signatureStatus: 'Firmado',
    executor: 'Carlos Mendoza - ITO',
    approver: 'Ana Silva - Mandante'
  },
  {
    id: '2',
    code: 'PROT-046',
    template: 'Prueba hidráulica instalaciones',
    workItem: 'Baños Piso 7',
    stage: 'Instalaciones',
    location: 'Torre A / Piso 7 / Baños',
    date: '2026-01-08',
    result: 'Observado',
    signatureStatus: 'Pendiente',
    executor: 'Pedro Lagos - ITO',
    approver: 'Pendiente'
  },
  {
    id: '3',
    code: 'PROT-047',
    template: 'Compactación de terreno',
    workItem: 'Sector Norte - Accesos',
    stage: 'Fundaciones',
    location: 'Sector Norte',
    date: '2025-12-20',
    result: 'Aprobado',
    signatureStatus: 'Firmado',
    executor: 'María González - ITO',
    approver: 'Juan Pérez - Contratista'
  }
];

export function QualityProtocolsModule() {
  const [activeTab, setActiveTab] = useState<'templates' | 'executions' | 'help'>('executions');
  const [showExecuteModal, setShowExecuteModal] = useState(false);

  const getResultVariant = (result: string) => {
    switch (result) {
      case 'Aprobado': return 'success';
      case 'Observado': return 'warning';
      case 'Rechazado': return 'danger';
      default: return 'neutral';
    }
  };

  const getSignatureVariant = (status: string) => {
    switch (status) {
      case 'Firmado': return 'success';
      case 'Pendiente': return 'warning';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Calidad / Protocolos / Ensayos</h1>
          <p className="text-sm text-gray-500 mt-1">
            Formularios ejecutables • Evidencias • Firmas • PDF automático
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="secondary"
            icon={<HelpCircle className="w-4 h-4" />}
            onClick={() => setActiveTab('help')}
          >
            ¿Cómo funciona?
          </Button>
          <Button 
            variant="primary" 
            icon={<Plus className="w-4 h-4" />}
            onClick={() => setShowExecuteModal(true)}
          >
            Ejecutar protocolo
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 overflow-x-auto">
        <nav className="flex gap-6">
          <button
            onClick={() => setActiveTab('executions')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
              activeTab === 'executions'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Ejecuciones
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
              activeTab === 'templates'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Plantillas
          </button>
          <button
            onClick={() => setActiveTab('help')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
              activeTab === 'help'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Guía completa
          </button>
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'help' && <QualityProtocolDetail />}

      {activeTab === 'executions' && (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Código</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Protocolo</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Partida</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ubicación</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resultado</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Firmas</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockExecutions.map((exec) => (
                  <tr key={exec.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <span className="font-mono text-sm font-medium text-blue-600">{exec.code}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{exec.template}</td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{exec.workItem}</p>
                        <p className="text-xs text-gray-500">{exec.stage}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{exec.location}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{exec.date}</td>
                    <td className="px-4 py-3">
                      <Badge variant={getResultVariant(exec.result)} size="sm">
                        {exec.result}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={getSignatureVariant(exec.signatureStatus)} size="sm">
                        {exec.signatureStatus}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 hover:bg-gray-100 rounded" title="Ver detalle">
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1.5 hover:bg-gray-100 rounded" title="Descargar PDF">
                          <FileText className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {activeTab === 'templates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockTemplates.map((template) => (
            <Card key={template.id} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckSquare className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{template.name}</h3>
                    <p className="text-xs text-gray-500">
                      {template.sections} secciones • {template.items} ítems
                    </p>
                  </div>
                </div>
                <Badge variant={template.active ? 'success' : 'neutral'} size="sm">
                  {template.active ? 'Activa' : 'Inactiva'}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="primary" 
                  size="sm" 
                  icon={<Play className="w-4 h-4" />}
                  onClick={() => setShowExecuteModal(true)}
                  className="flex-1"
                >
                  Ejecutar
                </Button>
                <Button variant="ghost" size="sm" icon={<Eye className="w-4 h-4" />}>
                  Ver
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function QualityProtocolDetail() {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <div className="flex gap-3">
        <CheckSquare className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-900">
          <p className="font-medium mb-1">Flujo de protocolos:</p>
          <ul className="space-y-1 text-xs">
            <li>1. Ejecutar protocolo → formulario con ítems Sí/No/NA + evidencias</li>
            <li>2. Finalizar → Generar PDF automático (se guarda en Documentos)</li>
            <li>3. Solicitar firmas → ITO/Contratista/Mandante según corresponda</li>
            <li>4. Firmado → Protocolo aprobado y archivado con versión</li>
          </ul>
        </div>
      </div>
    </div>
  );
}