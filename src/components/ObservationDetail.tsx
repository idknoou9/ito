import { useState } from 'react';
import { ArrowLeft, AlertCircle, MapPin, Calendar, User, Paperclip, MessageCircle, CheckCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockObservations } from '../data/mockData';

interface ObservationDetailProps {
  observationId: string | null;
  onNavigate: (view: any) => void;
}

export function ObservationDetail({ observationId, onNavigate }: ObservationDetailProps) {
  const [comment, setComment] = useState('');
  
  const observation = mockObservations.find(o => o.id === observationId);
  if (!observation) return <div>Observación no encontrada</div>;

  const timeline = [
    { id: 1, user: 'Carlos Mendoza', action: 'creó la observación', date: '2026-01-13 14:35', type: 'create' },
    { id: 2, user: 'Juan Pérez', action: 'comentó', date: '2026-01-13 15:20', type: 'comment', content: 'Estamos revisando el tema con el calculista' },
    { id: 3, user: 'Juan Pérez', action: 'cambió el estado a', date: '2026-01-13 16:10', type: 'status', status: 'En proceso' },
  ];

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
      {/* Back Button */}
      <button 
        onClick={() => onNavigate('observations')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Volver a observaciones</span>
      </button>

      {/* Header */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-semibold text-gray-900">{observation.title}</h1>
              <Badge variant={getSeverityVariant(observation.severity)}>{observation.severity}</Badge>
              <Badge variant={getStatusVariant(observation.status)}>{observation.status}</Badge>
            </div>
            <p className="text-gray-600">{observation.projectName}</p>
          </div>
          <div className="flex gap-2">
            {observation.status === 'En proceso' && (
              <Button variant="primary">Solicitar cierre</Button>
            )}
            {observation.status === 'Resuelta' && (
              <Button variant="primary">Validar y cerrar</Button>
            )}
          </div>
        </div>

        <div className="prose max-w-none">
          <p className="text-gray-700">{observation.description}</p>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Timeline */}
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Actividad</h2>
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      {item.type === 'create' && <AlertCircle className="w-4 h-4 text-blue-600" />}
                      {item.type === 'comment' && <MessageCircle className="w-4 h-4 text-blue-600" />}
                      {item.type === 'status' && <CheckCircle className="w-4 h-4 text-blue-600" />}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="absolute left-4 top-8 w-0.5 h-full bg-gray-200"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{item.user}</span> {item.action}
                      {item.status && <Badge variant="warning" size="sm">{item.status}</Badge>}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                    {item.content && (
                      <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700">{item.content}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Add Comment */}
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Agregar comentario</h2>
            <div className="space-y-3">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Escribe un comentario..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" icon={<Paperclip className="w-4 h-4" />}>
                  Adjuntar archivo
                </Button>
                <Button variant="primary" size="sm">Comentar</Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Detalles</h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <AlertCircle className="w-4 h-4" />
                  <span>Categoría</span>
                </div>
                <p className="font-medium text-gray-900">{observation.category}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <MapPin className="w-4 h-4" />
                  <span>Ubicación</span>
                </div>
                <p className="font-medium text-gray-900">{observation.location}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <Calendar className="w-4 h-4" />
                  <span>Fecha de creación</span>
                </div>
                <p className="font-medium text-gray-900">{observation.createdDate}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <Calendar className="w-4 h-4" />
                  <span>Fecha compromiso</span>
                </div>
                <p className="font-medium text-gray-900">{observation.dueDate}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <User className="w-4 h-4" />
                  <span>Responsable</span>
                </div>
                <p className="font-medium text-gray-900">{observation.responsible}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Archivos adjuntos</h2>
            <div className="space-y-2">
              {observation.attachments > 0 ? (
                Array.from({ length: observation.attachments }).map((_, i) => (
                  <button key={i} className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                    <Paperclip className="w-5 h-5 text-gray-600" />
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-gray-900">Foto evidencia {i + 1}.jpg</p>
                      <p className="text-xs text-gray-500">JPG • 2.4 MB</p>
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">Sin archivos adjuntos</p>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
