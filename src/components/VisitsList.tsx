import { useState } from 'react';
import { Calendar, Plus, Eye, MapPin, Users, Clock, List, Grid3x3 } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockVisits } from '../data/mockData';

interface VisitsListProps {
  onNavigate: (view: string, itemId?: string) => void;
}

export function VisitsList({ onNavigate }: VisitsListProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Visitas a terreno</h1>
          <p className="text-sm text-gray-500 mt-1">{mockVisits.length} visitas registradas</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              title="Vista lista"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              title="Vista cuadrícula"
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
          </div>
          <Button variant="primary" icon={<Plus className="w-4 h-4" />}>
            Nueva visita
          </Button>
        </div>
      </div>

      {/* Vista Lista */}
      {viewMode === 'list' && (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Objetivo</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Etapa</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Participantes</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Observaciones</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockVisits.map((visit) => (
                  <tr key={visit.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => onNavigate('visit-detail', visit.id)}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{visit.date}</p>
                          <p className="text-xs text-gray-500">{visit.time}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{visit.objective}</td>
                    <td className="px-4 py-3">
                      <Badge variant="neutral" size="sm">{visit.stage}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{visit.attendees?.length || 0}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={visit.observationsCreated > 0 ? 'warning' : 'neutral'} size="sm">
                        {visit.observationsCreated || visit.observationsCount || 0}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" icon={<Eye className="w-4 h-4" />}>
                          Ver detalle
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Vista Cuadrícula */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockVisits.map((visit) => (
            <Card 
              key={visit.id} 
              className="p-4 hover:shadow-lg transition-all cursor-pointer"
              onClick={() => onNavigate('visit-detail', visit.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{visit.date}</p>
                    <p className="text-xs text-gray-500">{visit.time}</p>
                  </div>
                </div>
                <Badge variant="neutral" size="sm">{visit.stage}</Badge>
              </div>

              <h3 className="font-medium text-gray-900 mb-3 line-clamp-2">{visit.objective}</h3>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="truncate">{visit.location || 'General'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span>{visit.attendees?.length || visit.participants?.length || 0} participantes</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>{visit.duration || '2 horas'}</span>
                </div>
              </div>

              {(visit.observationsCreated || visit.observationsCount) && (visit.observationsCreated > 0 || visit.observationsCount > 0) && (
                <div className="pt-3 border-t border-gray-200">
                  <Badge variant="warning" size="sm">
                    {visit.observationsCreated || visit.observationsCount} observación{(visit.observationsCreated || visit.observationsCount) > 1 ? 'es' : ''} levantada{(visit.observationsCreated || visit.observationsCount) > 1 ? 's' : ''}
                  </Badge>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}