import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Download, Mail, FileText } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { useState } from 'react';
import { SendEmailModal } from './SendEmailModal';

interface ViewPaymentStateModalProps {
  isOpen: boolean;
  onClose: () => void;
  payment?: any;
}

export function ViewPaymentStateModal({ isOpen, onClose, payment }: ViewPaymentStateModalProps) {
  const [showEmailModal, setShowEmailModal] = useState(false);

  if (!payment) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP'
    }).format(amount);
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Aprobado': return 'success';
      case 'En revisión': return 'warning';
      case 'Pagado': return 'info';
      default: return 'neutral';
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title={`Estado de Pago ${payment.number}`} size="xl">
        <div className="space-y-6">
          <div className="flex items-start justify-between pb-4 border-b border-gray-200">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="neutral">{payment.period}</Badge>
                <Badge variant={getStatusVariant(payment.status)}>{payment.status}</Badge>
              </div>
              <p className="text-3xl font-bold text-green-600">{formatCurrency(payment.amount)}</p>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="secondary" 
                size="sm" 
                icon={<Mail className="w-4 h-4" />}
                onClick={() => setShowEmailModal(true)}
              >
                Enviar
              </Button>
              <Button variant="secondary" size="sm" icon={<Download className="w-4 h-4" />}>
                Descargar PDF
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div>
              <span className="text-sm text-gray-500">Fecha</span>
              <p className="font-medium text-gray-900 mt-1">{payment.date}</p>
            </div>
            <div>
              <span className="text-sm text-gray-500">Avance</span>
              <p className="font-medium text-gray-900 mt-1">{payment.advancePercent}%</p>
            </div>
            <div>
              <span className="text-sm text-gray-500">Aprobaciones</span>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={payment.approvedITO ? 'success' : 'warning'} size="sm">
                  ITO: {payment.approvedITO ? '✓' : '⏳'}
                </Badge>
                <Badge variant={payment.approvedClient ? 'success' : 'warning'} size="sm">
                  Cliente: {payment.approvedClient ? '✓' : '⏳'}
                </Badge>
              </div>
            </div>
          </div>

          {payment.items && payment.items.length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Detalle de partidas</h4>
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Descripción</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cantidad</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">P. Unitario</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {payment.items.map((item: any, idx: number) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 text-sm text-gray-900">{item.description}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{item.quantity}</td>
                        <td className="px-4 py-3 text-sm text-gray-600 text-right">{formatCurrency(item.unitPrice)}</td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">{formatCurrency(item.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td colSpan={3} className="px-4 py-3 text-sm font-bold text-gray-900 text-right">Total:</td>
                      <td className="px-4 py-3 text-sm font-bold text-green-600 text-right">{formatCurrency(payment.amount)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          <div className="bg-gray-100 rounded-lg p-12 min-h-[300px] flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-lg shadow-md flex items-center justify-center mx-auto mb-4">
                <FileText className="w-12 h-12 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600 mb-2">Vista previa del estado de pago</p>
              <p className="text-xs text-gray-500">Documento PDF completo</p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
            <Button variant="secondary" onClick={onClose}>
              Cerrar
            </Button>
            {!payment.approvedITO && (
              <Button variant="primary">
                Aprobar (ITO)
              </Button>
            )}
          </div>
        </div>
      </Modal>

      <SendEmailModal 
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        attachedDocument={payment}
        prefilledSubject={`Estado de Pago ${payment.number} - ${payment.period}`}
      />
    </>
  );
}
