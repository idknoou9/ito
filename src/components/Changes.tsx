import { Plus, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockChanges } from '../data/mockData';

export function Changes() {
  const getStatusVariant = (status: string) => {
    if (status.includes('Aprobado')) return 'success';
    if (status.includes('revisión')) return 'warning';
    if (status.includes('Rechazado')) return 'danger';
    return 'info';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Cambios / Aumentos de Obra</h1>
          <p className="text-sm text-gray-500 mt-1">Control de modificaciones y aumentos</p>
        </div>
        <Button variant="primary" icon={<Plus className="w-4 h-4" />}>
          Nuevo cambio
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-500">Total cambios</p>
          <p className="text-2xl font-semibold text-gray-900 mt-1">{mockChanges.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Monto total</p>
          <p className="text-2xl font-semibold text-gray-900 mt-1">
            ${(mockChanges.reduce((acc, c) => acc + c.amount, 0) / 1000000).toFixed(1)}M
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Impacto en plazo</p>
          <p className="text-2xl font-semibold text-gray-900 mt-1">
            +{mockChanges.reduce((acc, c) => acc + c.impactDays, 0)} días
          </p>
        </Card>
      </div>

      {/* Changes List */}
      <div className="space-y-4">
        {mockChanges.map((change) => (
          <Card key={change.id} className="p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {change.code}
                  </span>
                  <h3 className="font-semibold text-gray-900">{change.title}</h3>
                  <Badge variant={getStatusVariant(change.status)}>{change.status}</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{change.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
              <div>
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <DollarSign className="w-4 h-4" />
                  <span>Monto</span>
                </div>
                <p className="font-semibold text-gray-900">
                  ${(change.amount / 1000000).toFixed(1)}M
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <Calendar className="w-4 h-4" />
                  <span>Impacto plazo</span>
                </div>
                <p className="font-semibold text-gray-900">
                  {change.impactDays > 0 ? `+${change.impactDays} días` : 'Sin impacto'}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Fecha propuesta</span>
                <p className="font-medium text-gray-900">{change.proposedDate}</p>
              </div>
              <div>
                <span className="text-gray-500">Propuesto por</span>
                <p className="font-medium text-gray-900">{change.proposedBy}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm">Ver detalle</Button>
              <Button variant="secondary" size="sm">Documentos ({change.attachments})</Button>
              {change.status === 'Aprobado mandante' && (
                <Button variant="primary" size="sm">Solicitar firmas</Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Flow Info */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-gray-900 mb-3">Flujo de aprobación</h3>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {['Propuesto', 'Revisión ITO', 'Aprobación mandante', 'Firmado'].map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg whitespace-nowrap">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {i + 1}
                </div>
                <span className="text-sm font-medium text-gray-900">{step}</span>
              </div>
              {i < 3 && (
                <div className="w-8 h-0.5 bg-blue-300"></div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
