import { useState } from 'react';
import { Plus, Search, Filter, Kanban } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockObservations } from '../data/mockData';

interface ObservationsListProps {
  onNavigate: (view: any, projectId?: string, itemId?: string) => void;
}

export function ObservationsList({ onNavigate }: ObservationsListProps) {
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const [statusFilter, setStatusFilter] = useState('Todas');
  const [severityFilter, setSeverityFilter] = useState('Todas');

  const filteredObservations = mockObservations.filter(obs => {
    const matchesStatus = statusFilter === 'Todas' || obs.status === statusFilter;
    const matchesSeverity = severityFilter === 'Todas' || obs.severity === severityFilter;
    return matchesStatus && matchesSeverity;
  });

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case 'Crítica': return 'danger';
      case 'Media': return 'warning';
      case 'Baja': return 'neutral';
      default: return 'neutral';
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Abierta': return 'danger';
      case 'En proceso': return 'warning';
      case 'Resuelta': return 'success';
      case 'Cerrada': return 'neutral';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Observaciones</h1>
          <p className="text-sm text-gray-500 mt-1">{filteredObservations.length} observaciones</p>
        </div>
        <Button variant="primary" icon={<Plus className="w-4 h-4" />}>
          Nueva observación
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar observaciones..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Todas</option>
            <option>Abierta</option>
            <option>En proceso</option>
            <option>Resuelta</option>
            <option>Cerrada</option>
          </select>
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Todas</option>
            <option>Crítica</option>
            <option>Media</option>
            <option>Baja</option>
          </select>
        </div>
      </Card>

      {/* Observations List */}
      <div className="space-y-4">
        {filteredObservations.map((obs) => (
          <Card 
            key={obs.id}
            className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('observation-detail', obs.projectId, obs.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-gray-900">{obs.title}</h3>
                  <Badge variant={getSeverityVariant(obs.severity)}>{obs.severity}</Badge>
                  <Badge variant={getStatusVariant(obs.status)}>{obs.status}</Badge>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{obs.description}</p>
                <p className="text-sm text-gray-500 mb-3">{obs.projectName}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Categoría</span>
                    <p className="font-medium text-gray-900">{obs.category}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Etapa</span>
                    <p className="font-medium text-gray-900">{obs.stage}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Ubicación</span>
                    <p className="font-medium text-gray-900">{obs.location}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Fecha compromiso</span>
                    <p className="font-medium text-gray-900">{obs.dueDate}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 ml-6">
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  {obs.attachments > 0 && <span>{obs.attachments} adjuntos</span>}
                  {obs.comments > 0 && <span>{obs.comments} comentarios</span>}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
