import { useState } from 'react';
import { Plus, Search, CheckSquare, Eye, Download } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { CreateQualityProtocolModal } from './modals/CreateQualityProtocolModal';
import { ViewQualityProtocolModal } from './modals/ViewQualityProtocolModal';

const mockProtocols = [
  {
    id: '1',
    code: 'PROT-001',
    name: 'Hormigonado Losa Piso 8',
    type: 'Hormigón',
    stage: 'Obra gruesa',
    date: '2026-01-10',
    responsible: 'Carlos Mendoza',
    status: 'Aprobado',
    result: 'Conforme',
    observations: 'Sin observaciones'
  },
  {
    id: '2',
    code: 'PROT-002',
    name: 'Prueba hidráulica instalaciones sanitarias',
    type: 'Instalaciones',
    stage: 'Instalaciones',
    date: '2026-01-08',
    responsible: 'María González',
    status: 'En revisión',
    result: 'Pendiente',
    observations: 'Pendiente aprobación mandante'
  },
  {
    id: '3',
    code: 'PROT-003',
    name: 'Ensayo compactación terreno',
    type: 'Movimiento de tierras',
    stage: 'Fundaciones',
    date: '2025-12-20',
    responsible: 'Pedro Lagos',
    status: 'Aprobado',
    result: 'Conforme',
    observations: 'Cumple especificaciones'
  }
];

export function QualityList() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedProtocol, setSelectedProtocol] = useState<any>(null);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Aprobado': return 'success';
      case 'En revisión': return 'warning';
      case 'Rechazado': return 'danger';
      default: return 'neutral';
    }
  };

  const getResultVariant = (result: string) => {
    switch (result) {
      case 'Conforme': return 'success';
      case 'No conforme': return 'danger';
      case 'Pendiente': return 'warning';
      default: return 'neutral';
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Calidad / Protocolos</h1>
          <p className="text-sm text-gray-500 mt-1">{mockProtocols.length} protocolos registrados</p>
        </div>
        <Button 
          variant="primary" 
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowCreateModal(true)}
        >
          Nuevo protocolo
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {mockProtocols.map((protocol) => (
          <Card key={protocol.id} className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <CheckSquare className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-900">{protocol.name}</h3>
                  <Badge variant="neutral" size="sm">{protocol.code}</Badge>
                  <Badge variant={getStatusVariant(protocol.status)}>{protocol.status}</Badge>
                  <Badge variant={getResultVariant(protocol.result)}>{protocol.result}</Badge>
                </div>
                
                <div className="grid grid-cols-4 gap-4 mt-4 text-sm">
                  <div>
                    <span className="text-gray-500">Tipo:</span>
                    <p className="font-medium text-gray-900">{protocol.type}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Etapa:</span>
                    <p className="font-medium text-gray-900">{protocol.stage}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Fecha:</span>
                    <p className="font-medium text-gray-900">{protocol.date}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Responsable:</span>
                    <p className="font-medium text-gray-900">{protocol.responsible}</p>
                  </div>
                </div>

                {protocol.observations && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">{protocol.observations}</p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 ml-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  icon={<Eye className="w-4 h-4" />}
                  onClick={() => {
                    setSelectedProtocol(protocol);
                    setShowViewModal(true);
                  }}
                >
                  Ver detalles
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  icon={<Download className="w-4 h-4" />}
                >
                  Descargar PDF
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Modals */}
      <CreateQualityProtocolModal 
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
      <ViewQualityProtocolModal 
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        protocol={selectedProtocol}
      />
    </div>
  );
}
