import { useState } from 'react';
import { ArrowLeft, MessageCircle, Paperclip, Send } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockRDIs } from '../data/mockData';

interface RDIDetailProps {
  rdiId: string | null;
  onNavigate: (view: any) => void;
}

export function RDIDetail({ rdiId, onNavigate }: RDIDetailProps) {
  const [response, setResponse] = useState('');
  
  const rdi = mockRDIs.find(r => r.id === rdiId);
  if (!rdi) return <div>RDI no encontrada</div>;

  const conversation = rdi.responses > 0 ? [
    {
      id: 1,
      author: 'Carlos Mendoza',
      role: 'ITO',
      date: '2026-01-12 10:30',
      content: rdi.description
    },
    {
      id: 2,
      author: 'Arquitecto XYZ',
      role: 'Proyectista',
      date: '2026-01-12 14:45',
      content: 'La altura de antepecho debe ser 100cm según normativa OGUC Art. 4.2.12. Se emitirá plano modificado con número de revisión actualizado.',
      attachments: ['Plano_Modificado_Rev_B.pdf']
    }
  ] : [
    {
      id: 1,
      author: 'Carlos Mendoza',
      role: 'ITO',
      date: rdi.createdDate + ' 10:30',
      content: rdi.description
    }
  ];

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Abierta': return 'danger';
      case 'Respondida': return 'success';
      case 'Cerrada': return 'neutral';
      default: return 'neutral';
    }
  };

  const getPriorityVariant = (priority: string) => {
    switch (priority) {
      case 'Alta': return 'danger';
      case 'Media': return 'warning';
      case 'Baja': return 'neutral';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button 
        onClick={() => onNavigate('rdi')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Volver a RDI</span>
      </button>

      {/* Header */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {rdi.code}
              </span>
              <h1 className="text-2xl font-semibold text-gray-900">{rdi.subject}</h1>
              <Badge variant={getStatusVariant(rdi.status)}>{rdi.status}</Badge>
              <Badge variant={getPriorityVariant(rdi.priority)} size="sm">{rdi.priority}</Badge>
            </div>
            <p className="text-gray-600">{rdi.projectName}</p>
          </div>
          {rdi.status === 'Respondida' && (
            <Button variant="primary">Marcar como cerrada</Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Disciplina</span>
            <p className="font-medium text-gray-900">{rdi.discipline}</p>
          </div>
          <div>
            <span className="text-gray-500">Creado por</span>
            <p className="font-medium text-gray-900">{rdi.createdBy}</p>
          </div>
          <div>
            <span className="text-gray-500">Asignado a</span>
            <p className="font-medium text-gray-900">{rdi.assignedTo}</p>
          </div>
          <div>
            <span className="text-gray-500">Respuesta requerida</span>
            <p className="font-medium text-gray-900">{rdi.requiredDate}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversation */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Conversación</h2>
            <div className="space-y-4">
              {conversation.map((msg) => (
                <div key={msg.id} className="border-l-2 border-blue-500 pl-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium text-gray-900">{msg.author}</span>
                    <span className="text-xs text-gray-500">({msg.role})</span>
                    <span className="text-xs text-gray-400">• {msg.date}</span>
                  </div>
                  <p className="text-gray-700 mb-2">{msg.content}</p>
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {msg.attachments.map((file, i) => (
                        <div key={i} className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded text-sm">
                          <Paperclip className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-700">{file}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Response Form */}
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Agregar respuesta</h2>
            <div className="space-y-3">
              <textarea
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Escribe tu respuesta..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" icon={<Paperclip className="w-4 h-4" />}>
                  Adjuntar archivos
                </Button>
                <Button variant="primary" size="sm" icon={<Send className="w-4 h-4" />}>
                  Enviar respuesta
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Información</h2>
            <div className="space-y-4 text-sm">
              <div>
                <span className="text-gray-500">Fecha creación</span>
                <p className="font-medium text-gray-900">{rdi.createdDate}</p>
              </div>
              {rdi.responseDate && (
                <div>
                  <span className="text-gray-500">Fecha respuesta</span>
                  <p className="font-medium text-gray-900">{rdi.responseDate}</p>
                </div>
              )}
              <div>
                <span className="text-gray-500">Archivos adjuntos</span>
                <p className="font-medium text-gray-900">{rdi.attachments} archivos</p>
              </div>
              <div>
                <span className="text-gray-500">Respuestas</span>
                <p className="font-medium text-gray-900">{rdi.responses} respuestas</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Acciones</h2>
            <div className="space-y-2">
              <Button variant="secondary" size="sm" fullWidth>
                Descargar conversación
              </Button>
              <Button variant="secondary" size="sm" fullWidth>
                Compartir por email
              </Button>
              <Button variant="secondary" size="sm" fullWidth>
                Ver historial completo
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
