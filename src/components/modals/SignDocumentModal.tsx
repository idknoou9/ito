import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { CheckCircle, FileText, Shield } from 'lucide-react';

interface SignDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  document?: any;
}

export function SignDocumentModal({ isOpen, onClose, document }: SignDocumentModalProps) {
  const [agreed, setAgreed] = useState(false);
  const [signing, setSigning] = useState(false);
  const [signed, setSigned] = useState(false);

  const handleSign = () => {
    setSigning(true);
    // Simulación de proceso de firma
    setTimeout(() => {
      setSigning(false);
      setSigned(true);
      setTimeout(() => {
        alert('✅ Documento firmado exitosamente');
        onClose();
        setSigned(false);
        setAgreed(false);
      }, 2000);
    }, 1500);
  };

  if (signed) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Firma electrónica" size="md">
        <div className="py-12 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Documento firmado exitosamente
          </h3>
          <p className="text-sm text-gray-600">
            La firma ha sido registrada y almacenada de forma segura
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Firmar documento" size="md">
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex gap-3">
            <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900 mb-1">
                Firma electrónica avanzada
              </p>
              <p className="text-xs text-blue-700">
                Tu firma será registrada con fecha, hora y datos de autenticación.
                Este proceso cumple con la Ley 19.799 de firma electrónica.
              </p>
            </div>
          </div>
        </div>

        {document && (
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{document.name}</h4>
                <p className="text-sm text-gray-500">{document.category} • {document.version}</p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Información del firmante
            </label>
            <div className="bg-gray-50 rounded-lg p-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Nombre:</span>
                <span className="font-medium text-gray-900">Carlos Mendoza</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">RUT:</span>
                <span className="font-medium text-gray-900">12.345.678-9</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Email:</span>
                <span className="font-medium text-gray-900">cmendoza@ito.cl</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Fecha y hora:</span>
                <span className="font-medium text-gray-900">
                  {new Date().toLocaleString('es-CL')}
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">
                Declaro que he leído y revisado el documento completo. Entiendo que al firmar 
                electrónicamente este documento, este tendrá la misma validez legal que una 
                firma manuscrita.
              </span>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <Button 
            variant="secondary" 
            onClick={onClose}
            disabled={signing}
          >
            Cancelar
          </Button>
          <Button 
            variant="primary"
            onClick={handleSign}
            disabled={!agreed || signing}
          >
            {signing ? 'Firmando...' : 'Firmar documento'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
