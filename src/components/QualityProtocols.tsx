import { Plus, CheckSquare, FileCheck } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockQualityProtocols } from '../data/mockData';

export function QualityProtocols() {
  const getResultVariant = (result: string) => {
    switch (result) {
      case 'Aprobado': return 'success';
      case 'Observado': return 'warning';
      case 'Rechazado': return 'danger';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Calidad / Protocolos</h1>
          <p className="text-sm text-gray-500 mt-1">Control de calidad y protocolos técnicos</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon={<FileCheck className="w-4 h-4" />}>
            Plantillas
          </Button>
          <Button variant="primary" icon={<Plus className="w-4 h-4" />}>
            Nuevo protocolo
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-500">Total protocolos</p>
          <p className="text-2xl font-semibold text-gray-900 mt-1">{mockQualityProtocols.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Aprobados</p>
          <p className="text-2xl font-semibold text-green-600 mt-1">
            {mockQualityProtocols.filter(p => p.result === 'Aprobado').length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Observados</p>
          <p className="text-2xl font-semibold text-yellow-600 mt-1">
            {mockQualityProtocols.filter(p => p.result === 'Observado').length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Rechazados</p>
          <p className="text-2xl font-semibold text-red-600 mt-1">0</p>
        </Card>
      </div>

      {/* Protocols List */}
      <div className="space-y-4">
        {mockQualityProtocols.map((protocol) => (
          <Card key={protocol.id} className="p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-gray-900">{protocol.name}</h3>
                  <Badge variant={getResultVariant(protocol.result)}>{protocol.result}</Badge>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                  <div>
                    <span className="text-gray-500">Categoría</span>
                    <p className="font-medium text-gray-900">{protocol.category}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Etapa</span>
                    <p className="font-medium text-gray-900">{protocol.stage}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Ubicación</span>
                    <p className="font-medium text-gray-900">{protocol.location}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Fecha</span>
                    <p className="font-medium text-gray-900">{protocol.completedDate}</p>
                  </div>
                </div>

                {protocol.observations && (
                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                    {protocol.observations}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-end gap-2 ml-6">
                <span className="text-sm text-gray-500">{protocol.attachments} adjuntos</span>
                <Button variant="secondary" size="sm">Ver detalle</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Template Categories */}
      <Card className="p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Plantillas de protocolos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Hormigón estructural', icon: CheckSquare, count: 5 },
            { name: 'Impermeabilización', icon: CheckSquare, count: 3 },
            { name: 'Instalaciones sanitarias', icon: CheckSquare, count: 4 },
            { name: 'Instalaciones eléctricas', icon: CheckSquare, count: 4 },
            { name: 'Carpintería metálica', icon: CheckSquare, count: 2 },
            { name: 'Terminaciones', icon: CheckSquare, count: 6 },
          ].map((template, i) => {
            const Icon = template.icon;
            return (
              <button
                key={i}
                className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-gray-900">{template.name}</p>
                  <p className="text-xs text-gray-500">{template.count} plantillas</p>
                </div>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
