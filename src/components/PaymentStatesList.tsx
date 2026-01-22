import { useState } from 'react';
import { Plus, Search, DollarSign, Eye, Download, Mail } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { CreatePaymentStateModal } from './modals/CreatePaymentStateModal';
import { ViewPaymentStateModal } from './modals/ViewPaymentStateModal';
import { SendEmailModal } from './modals/SendEmailModal';

const mockPaymentStates = [
  {
    id: '1',
    number: 'EP-005',
    period: 'Mayo 2026',
    date: '2026-05-31',
    amount: 285000000,
    advancePercent: 8.5,
    status: 'En revisión',
    approvedITO: true,
    approvedClient: false,
    items: [
      { description: 'Hormigón pisos 7 y 8', quantity: '450 m3', unitPrice: 180000, total: 81000000 },
      { description: 'Enfierradura pisos 7 y 8', quantity: '45 ton', unitPrice: 1200000, total: 54000000 },
      { description: 'Terminaciones interiores', quantity: 'Global', unitPrice: 150000000, total: 150000000 }
    ]
  },
  {
    id: '2',
    number: 'EP-004',
    period: 'Abril 2026',
    date: '2026-04-30',
    amount: 320000000,
    advancePercent: 9.2,
    status: 'Aprobado',
    approvedITO: true,
    approvedClient: true,
    items: []
  },
  {
    id: '3',
    number: 'EP-003',
    period: 'Marzo 2026',
    date: '2026-03-31',
    amount: 295000000,
    advancePercent: 8.8,
    status: 'Pagado',
    approvedITO: true,
    approvedClient: true,
    items: []
  }
];

export function PaymentStatesList() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<any>(null);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Aprobado': return 'success';
      case 'En revisión': return 'warning';
      case 'Observado': return 'danger';
      case 'Pagado': return 'info';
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
          <h1 className="text-2xl font-semibold text-gray-900">Estados de Pago</h1>
          <p className="text-sm text-gray-500 mt-1">{mockPaymentStates.length} estados de pago</p>
        </div>
        <Button 
          variant="primary" 
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowCreateModal(true)}
        >
          Nuevo estado de pago
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {mockPaymentStates.map((payment) => (
          <Card key={payment.id} className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <h3 className="font-semibold text-gray-900">Estado de Pago {payment.number}</h3>
                  <Badge variant="neutral" size="sm">{payment.period}</Badge>
                  <Badge variant={getStatusVariant(payment.status)}>{payment.status}</Badge>
                </div>
                
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div>
                    <span className="text-sm text-gray-500">Monto</span>
                    <p className="text-lg font-bold text-green-600">{formatCurrency(payment.amount)}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Avance</span>
                    <p className="text-lg font-bold text-blue-600">{payment.advancePercent}%</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Fecha</span>
                    <p className="font-medium text-gray-900">{payment.date}</p>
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

                {payment.items.length > 0 && (
                  <div className="border-t border-gray-200 pt-3">
                    <p className="text-sm font-medium text-gray-700 mb-2">Principales partidas:</p>
                    <div className="space-y-1">
                      {payment.items.slice(0, 2).map((item, idx) => (
                        <p key={idx} className="text-sm text-gray-600">
                          • {item.description} - {formatCurrency(item.total)}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 ml-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  icon={<Eye className="w-4 h-4" />}
                  onClick={() => {
                    setSelectedPayment(payment);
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
                <Button 
                  variant="ghost" 
                  size="sm" 
                  icon={<Mail className="w-4 h-4" />}
                  onClick={() => {
                    setSelectedPayment(payment);
                    setShowEmailModal(true);
                  }}
                >
                  Enviar
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Modals */}
      <CreatePaymentStateModal 
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
      <ViewPaymentStateModal 
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        payment={selectedPayment}
      />
      <SendEmailModal 
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        attachedDocument={selectedPayment}
        prefilledSubject={selectedPayment ? `Estado de Pago ${selectedPayment.number} - ${selectedPayment.period}` : ''}
      />
    </div>
  );
}
