import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Download, Share2, FileText, Clock, User } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { useState } from 'react';
import { ViewDocumentVersionModal } from './ViewDocumentVersionModal';
import { SendEmailModal } from './SendEmailModal';

interface ViewDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  document?: any;
}

export function ViewDocumentModal({ isOpen, onClose, document }: ViewDocumentModalProps) {
  const [showVersionModal, setShowVersionModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState<any>(null);

  if (!document) return null;

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Aprobado': return 'success';
      case 'En revisión': return 'warning';
      case 'Observado': return 'danger';
      case 'Vigente': return 'info';
      default: return 'neutral';
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Vista previa del documento" size="xl">
      <div className="space-y-6">
        {/* Document Header */}
        <div className="flex items-start justify-between pb-4 border-b border-gray-200">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">{document.name}</h3>
              <Badge variant={getStatusVariant(document.status)}>{document.status}</Badge>
              {document.requiresSignature && (
                <Badge variant={document.signed ? 'success' : 'warning'} size="sm">
                  {document.signed ? 'Firmado' : 'Pendiente firma'}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <FileText className="w-4 h-4" />
                {document.category}
              </span>
              <span>•</span>
              <span>{document.version}</span>
              <span>•</span>
              <span>{document.size}</span>
              <span>•</span>
              <span>{document.format}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" icon={<Download className="w-4 h-4" />}>
              Descargar
            </Button>
            <Button 
              variant="secondary" 
              size="sm" 
              icon={<Share2 className="w-4 h-4" />}
              onClick={() => setShowEmailModal(true)}
            >
              Compartir
            </Button>
          </div>
        </div>

        {/* Document Preview */}
        <div className="bg-gray-100 rounded-lg p-12 min-h-[500px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-white rounded-lg shadow-md flex items-center justify-center mx-auto mb-4">
              <FileText className="w-12 h-12 text-blue-600" />
            </div>
            <p className="text-sm text-gray-600 mb-2">Vista previa del documento</p>
            <p className="text-xs text-gray-500">
              En producción, aquí se mostraría el visor de PDF
            </p>
          </div>
        </div>

        {/* Document Info */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                <User className="w-4 h-4" />
                <span>Subido por</span>
              </div>
              <p className="font-medium text-gray-900">{document.uploadedBy}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                <Clock className="w-4 h-4" />
                <span>Fecha de carga</span>
              </div>
              <p className="font-medium text-gray-900">{document.uploadDate}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-sm text-gray-500 mb-2 block">Compartido con</span>
              <div className="flex flex-wrap gap-2">
                {document.sharedWith.map((role: string, i: number) => (
                  <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Version History */}
        <div className="border-t border-gray-200 pt-4">
          <h4 className="font-medium text-gray-900 mb-3">Historial de versiones</h4>
          <div className="space-y-2">
            {[
              { version: 'v3', date: '2026-01-08', user: 'Ana Silva', changes: 'Actualización de especificaciones técnicas' },
              { version: 'v2', date: '2025-12-15', user: 'Carlos Mendoza', changes: 'Corrección de errores menores' },
              { version: 'v1', date: '2025-08-15', user: 'Juan Pérez', changes: 'Versión inicial' }
            ].map((v, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-gray-900">{v.version}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500">{v.date}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-600">{v.user}</span>
                  </div>
                  <p className="text-sm text-gray-600">{v.changes}</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedVersion(v);
                    setShowVersionModal(true);
                  }}
                >
                  Ver
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <Button variant="secondary" onClick={onClose}>
            Cerrar
          </Button>
          {document.requiresSignature && !document.signed && (
            <Button variant="primary">
              Firmar documento
            </Button>
          )}
        </div>
      </div>

      {/* Sub-modals */}
      <ViewDocumentVersionModal 
        isOpen={showVersionModal}
        onClose={() => setShowVersionModal(false)}
        version={selectedVersion}
        documentName={document?.name}
      />
      <SendEmailModal 
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        attachedDocument={document}
        prefilledSubject={`Documento compartido - ${document?.name}`}
      />
    </Modal>
  );
}