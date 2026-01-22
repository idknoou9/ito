import { useState } from 'react';
import { Plus, TrendingUp, Eye, Download } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { CreateChangeOrderModal } from './modals/CreateChangeOrderModal';
import { ViewChangeOrderModal } from './modals/ViewChangeOrderModal';

const mockChangeOrders = [
  {
    id: '1',
    code: 'AO-003',
    name: 'Modificación altura de cielo en oficinas piso 12',
    type: 'Aumento de Obra',
    date: '2026-01-05',
    requestedBy: 'Mandante',
    amount: 45000000,
    status: 'Aprobado',
    impact: 'Plazo: +5 días',
    description: 'Aumento de altura de cielo de 2.40m a 2.80m en oficinas piso 12'
  },
  {
    id: '2',
    code: 'AO-002',
    name: 'Cambio de terminación de pisos en lobby',
    type: 'Aumento de Obra',
    date: '2025-12-10',
    requestedBy: 'Mandante',
    amount: 28000000,
    status: 'En negociación',
    impact: 'Plazo: Neutro',
    description: 'Cambio de porcelanato estándar a mármol importado'
  },
  {
    id: '3',
    code: 'DO-001',
    name: 'Eliminación de tabiques divisorios piso 10',
    type: 'Descuento de Obra',
    date: '2025-11-20',
    requestedBy: 'Contratista',
    amount: -12000000,
    status: 'Aprobado',
    impact: 'Plazo: -3 días',
    description: 'Eliminación de tabiques interiores según nueva distribución'
  }
];

export function ChangesList() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedChange, setSelectedChange] = useState<any>(null);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Aprobado': return 'success';
      case 'En negociación': return 'warning';
      case 'Rechazado': return 'danger';
      default: return 'neutral';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP'
    }).format(amount);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Cambios / Aumentos de Obra</h1>
          <p className="text-sm text-gray-500 mt-1">{mockChangeOrders.length} órdenes de cambio</p>
        </div>
        <Button 
          variant="primary" 
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowCreateModal(true)}
        >
          Nueva orden de cambio
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {mockChangeOrders.map((change) => (
          <Card key={change.id} className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-900">{change.name}</h3>
                  <Badge variant="neutral" size="sm">{change.code}</Badge>
                  <Badge variant={getStatusVariant(change.status)}>{change.status}</Badge>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{change.description}</p>

                <div className="grid grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Tipo:</span>
                    <p className="font-medium text-gray-900">{change.type}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Solicitado por:</span>
                    <p className="font-medium text-gray-900">{change.requestedBy}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Monto:</span>
                    <p className={`font-bold ${change.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatCurrency(change.amount)}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500">Impacto:</span>
                    <p className="font-medium text-gray-900">{change.impact}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  icon={<Eye className="w-4 h-4" />}
                  onClick={() => {
                    setSelectedChange(change);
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
      <CreateChangeOrderModal 
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
      <ViewChangeOrderModal 
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        change={selectedChange}
      />
    </div>
  );
}
