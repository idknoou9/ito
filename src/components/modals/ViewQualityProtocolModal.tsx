import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Download, FileText, CheckCircle } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface ViewQualityProtocolModalProps {
  isOpen: boolean;
  onClose: () => void;
  protocol?: any;
}

export function ViewQualityProtocolModal({ isOpen, onClose, protocol }: ViewQualityProtocolModalProps) {
  if (!protocol) return null;

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Aprobado': return 'success';
      case 'En revisión': return 'warning';
      default: return 'neutral';
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Detalle del protocolo" size="xl">
      <div className="space-y-6">
        <div className="flex items-start justify-between pb-4 border-b border-gray-200">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">{protocol.name}</h3>
              <Badge variant="neutral">{protocol.code}</Badge>
              <Badge variant={getStatusVariant(protocol.status)}>{protocol.status}</Badge>
            </div>
          </div>
          <Button variant="secondary" size="sm" icon={<Download className="w-4 h-4" />}>
            Descargar PDF
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <span className="text-sm text-gray-500">Tipo de protocolo</span>
            <p className="font-medium text-gray-900 mt-1">{protocol.type}</p>
          </div>
          <div>
            <span className="text-sm text-gray-500">Etapa</span>
            <p className="font-medium text-gray-900 mt-1">{protocol.stage}</p>
          </div>
          <div>
            <span className="text-sm text-gray-500">Fecha de ejecución</span>
            <p className="font-medium text-gray-900 mt-1">{protocol.date}</p>
          </div>
          <div>
            <span className="text-sm text-gray-500">Responsable</span>
            <p className="font-medium text-gray-900 mt-1">{protocol.responsible}</p>
          </div>
        </div>

        <div className="bg-gray-100 rounded-lg p-12 min-h-[400px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-white rounded-lg shadow-md flex items-center justify-center mx-auto mb-4">
              <FileText className="w-12 h-12 text-blue-600" />
            </div>
            <p className="text-sm text-gray-600 mb-2">Vista previa del protocolo</p>
            <p className="text-xs text-gray-500">Documento PDF con detalles, resultados y firmas</p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <h4 className="font-medium text-gray-900 mb-3">Resultado</h4>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant={protocol.result === 'Conforme' ? 'success' : 'danger'} size="lg">
              {protocol.result}
            </Badge>
          </div>
          <p className="text-sm text-gray-600 mt-2">{protocol.observations}</p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <Button variant="secondary" onClick={onClose}>
            Cerrar
          </Button>
        </div>
      </div>
    </Modal>
  );
}
