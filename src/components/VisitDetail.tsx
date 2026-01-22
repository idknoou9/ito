import { ArrowLeft, Calendar, MapPin, Users, FileText, Camera, Download } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockVisits, mockObservations } from '../data/mockData';

interface VisitDetailProps {
  visitId: string | null;
  onNavigate: (view: any) => void;
}

export function VisitDetail({ visitId, onNavigate }: VisitDetailProps) {
  const visit = mockVisits.find(v => v.id === visitId);
  if (!visit) return <div>Visita no encontrada</div>;

  const visitObservations = mockObservations.filter(o => o.visitId === visitId);

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button 
        onClick={() => onNavigate('visits')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Volver a visitas</span>
      </button>

      {/* Header */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-semibold text-gray-900">{visit.objective}</h1>
              <Badge variant={visit.status === 'Completada' ? 'success' : 'info'}>
                {visit.status}
              </Badge>
            </div>
            <p className="text-gray-600">{visit.projectName}</p>
          </div>
          <Button variant="primary" icon={<FileText className="w-4 h-4" />}>
            Generar acta PDF
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <Calendar className="w-4 h-4" />
              <span>Fecha y hora</span>
            </div>
            <p className="font-medium text-gray-900">{visit.date} • {visit.time}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <MapPin className="w-4 h-4" />
              <span>Etapa</span>
            </div>
            <p className="font-medium text-gray-900">{visit.stage}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <Users className="w-4 h-4" />
              <span>Inspector responsable</span>
            </div>
            <p className="font-medium text-gray-900">{visit.inspector}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Notes */}
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Notas de la visita</h2>
            <p className="text-gray-700 leading-relaxed">{visit.notes || 'Sin notas registradas'}</p>
          </Card>

          {/* Observations */}
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">
              Observaciones levantadas ({visitObservations.length})
            </h2>
            <div className="space-y-3">
              {visitObservations.map((obs) => (
                <div 
                  key={obs.id}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer"
                  onClick={() => onNavigate('observation-detail')}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-gray-900">{obs.title}</h3>
                        <Badge variant={
                          obs.severity === 'Crítica' ? 'danger' : 
                          obs.severity === 'Media' ? 'warning' : 'neutral'
                        }>
                          {obs.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{obs.description}</p>
                    </div>
                  </div>
                </div>
              ))}
              {visitObservations.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">
                  No se levantaron observaciones en esta visita
                </p>
              )}
            </div>
          </Card>

          {/* Photos */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Registro fotográfico ({visit.photos})</h2>
              <Button variant="secondary" size="sm" icon={<Download className="w-4 h-4" />}>
                Descargar todas
              </Button>
            </div>
            {visit.photos > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Array.from({ length: Math.min(visit.photos, 6) }).map((_, i) => (
                  <div key={i} className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                    <Camera className="w-8 h-8 text-gray-400" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-8">
                No se adjuntaron fotografías
              </p>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Participantes</h2>
            <div className="space-y-3">
              {visit.attendees.map((attendee, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="text-sm text-gray-700">{attendee}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Documentos</h2>
            <div className="space-y-2">
              {visit.status === 'Completada' && (
                <button className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <FileText className="w-5 h-5 text-gray-600" />
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-gray-900">Acta de visita</p>
                    <p className="text-xs text-gray-500">PDF • 1.2 MB</p>
                  </div>
                  <Download className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
