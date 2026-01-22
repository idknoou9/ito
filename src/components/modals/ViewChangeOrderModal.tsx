import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Download, FileText } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface ViewChangeOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  change?: any;
}

export function ViewChangeOrderModal({ isOpen, onClose, change }: ViewChangeOrderModalProps) {
  if (!change) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP'
    }).format(amount);
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Aprobado': return 'success';
      case 'En negociación': return 'warning';
      case 'Rechazado': return 'danger';
      default: return 'neutral';
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Detalle de orden de cambio" size="xl">
      <div className="space-y-6">
        <div className="flex items-start justify-between pb-4 border-b border-gray-200">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">{change.name}</h3>
              <Badge variant="neutral">{change.code}</Badge>
              <Badge variant={getStatusVariant(change.status)}>{change.status}</Badge>
            </div>
            <p className="text-sm text-gray-600">{change.description}</p>
          </div>
          <Button variant="secondary" size="sm" icon={<Download className="w-4 h-4" />}>
            Descargar PDF
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <span className="text-sm text-gray-500">Tipo</span>
            <p className="font-medium text-gray-900 mt-1">{change.type}</p>
          </div>
          <div>
            <span className="text-sm text-gray-500">Solicitado por</span>
            <p className="font-medium text-gray-900 mt-1">{change.requestedBy}</p>
          </div>
          <div>
            <span className="text-sm text-gray-500">Monto</span>
            <p className={`text-xl font-bold mt-1 ${change.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(change.amount)}
            </p>
          </div>
          <div>
            <span className="text-sm text-gray-500">Impacto en plazo</span>
            <p className="font-medium text-gray-900 mt-1">{change.impact}</p>
          </div>
        </div>

        <div className="bg-gray-100 rounded-lg p-12 min-h-[400px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-white rounded-lg shadow-md flex items-center justify-center mx-auto mb-4">
              <FileText className="w-12 h-12 text-blue-600" />
            </div>
            <p className="text-sm text-gray-600 mb-2">Vista previa de la orden de cambio</p>
            <p className="text-xs text-gray-500">Documento PDF con detalles y cotización</p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <Button variant="secondary" onClick={onClose}>
            Cerrar
          </Button>
          {change.status === 'En negociación' && (
            <>
              <Button variant="danger">
                Rechazar
              </Button>
              <Button variant="primary">
                Aprobar
              </Button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
