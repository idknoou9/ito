import { Plus, Search, Clock } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockRDIs } from '../data/mockData';
import { useState } from 'react';
import { CreateRDIModal } from './modals/CreateRDIModal';

interface RDIListProps {
  onNavigate: (view: any, projectId?: string, itemId?: string) => void;
}

export function RDIList({ onNavigate }: RDIListProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);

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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">RDI / RFI</h1>
          <p className="text-sm text-gray-500 mt-1">Solicitudes de Información</p>
        </div>
        <Button 
          variant="primary" 
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowCreateModal(true)}
        >
          Nueva RDI
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-500">Abiertas</p>
          <p className="text-2xl font-semibold text-red-600 mt-1">
            {mockRDIs.filter(r => r.status === 'Abierta').length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Respondidas</p>
          <p className="text-2xl font-semibold text-green-600 mt-1">
            {mockRDIs.filter(r => r.status === 'Respondida').length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Tiempo promedio respuesta</p>
          <p className="text-2xl font-semibold text-gray-900 mt-1">2.5 días</p>
        </Card>
      </div>

      {/* RDI List */}
      <div className="space-y-4">
        {mockRDIs.map((rdi) => (
          <Card 
            key={rdi.id}
            className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('rdi-detail', rdi.projectId, rdi.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {rdi.code}
                  </span>
                  <h3 className="font-semibold text-gray-900">{rdi.subject}</h3>
                  <Badge variant={getStatusVariant(rdi.status)}>{rdi.status}</Badge>
                  <Badge variant={getPriorityVariant(rdi.priority)} size="sm">{rdi.priority}</Badge>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{rdi.description}</p>
                <p className="text-sm text-gray-500 mb-3">{rdi.projectName}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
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
                    <span className="text-gray-500">Fecha requerida</span>
                    <p className="font-medium text-gray-900">{rdi.requiredDate}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 ml-6">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  {rdi.attachments > 0 && <span>{rdi.attachments} adjuntos</span>}
                  {rdi.responses > 0 && <span>{rdi.responses} respuestas</span>}
                </div>
                {rdi.responseDate && (
                  <div className="flex items-center gap-1 text-xs text-green-600">
                    <Clock className="w-3 h-3" />
                    <span>Respondida {rdi.responseDate}</span>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Modal */}
      <CreateRDIModal 
        isOpen={showCreateModal} 
        onClose={() => setShowCreateModal(false)}
      />
    </div>
  );
}