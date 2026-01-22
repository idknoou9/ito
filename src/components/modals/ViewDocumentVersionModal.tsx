import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Download, FileText, Clock } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface ViewDocumentVersionModalProps {
  isOpen: boolean;
  onClose: () => void;
  version?: {
    version: string;
    date: string;
    user: string;
    changes: string;
  };
  documentName?: string;
}

export function ViewDocumentVersionModal({ 
  isOpen, 
  onClose, 
  version,
  documentName 
}: ViewDocumentVersionModalProps) {
  if (!version) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${documentName} - ${version.version}`} size="xl">
      <div className="space-y-6">
        {/* Version Info */}
        <div className="flex items-start justify-between pb-4 border-b border-gray-200">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <Badge variant="info">{version.version}</Badge>
              <span className="text-sm text-gray-500">Versión anterior</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {version.date}
              </span>
              <span>•</span>
              <span>{version.user}</span>
            </div>
            <p className="text-sm text-gray-600 mt-2">{version.changes}</p>
          </div>
          <Button variant="secondary" size="sm" icon={<Download className="w-4 h-4" />}>
            Descargar esta versión
          </Button>
        </div>

        {/* Document Preview */}
        <div className="bg-gray-100 rounded-lg p-12 min-h-[500px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-white rounded-lg shadow-md flex items-center justify-center mx-auto mb-4">
              <FileText className="w-12 h-12 text-blue-600" />
            </div>
            <p className="text-sm text-gray-600 mb-2">Vista previa de {version.version}</p>
            <p className="text-xs text-gray-500">
              Documento histórico - Solo lectura
            </p>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <span className="font-medium">Nota:</span> Esta es una versión anterior del documento.
            Para ver la versión actual, cierra esta ventana.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <Button variant="secondary" onClick={onClose}>
            Cerrar
          </Button>
          <Button variant="primary" icon={<Download className="w-4 h-4" />}>
            Descargar {version.version}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
