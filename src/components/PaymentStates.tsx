import { DollarSign, Eye, FileText } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockPaymentStates } from '../data/mockData';

export function PaymentStates() {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Firmado': return 'success';
      case 'Aprobado': return 'success';
      case 'En revisión': return 'warning';
      case 'Observado': return 'danger';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Estados de Pago</h1>
          <p className="text-sm text-gray-500 mt-1">Control de pagos mensuales</p>
        </div>
        <Button variant="primary" icon={<FileText className="w-4 h-4" />}>
          Nuevo estado de pago
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-500">Total estados de pago</p>
          <p className="text-2xl font-semibold text-gray-900 mt-1">{mockPaymentStates.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Monto acumulado</p>
          <p className="text-2xl font-semibold text-gray-900 mt-1">
            ${(mockPaymentStates.reduce((acc, p) => acc + p.amount, 0) / 1000000).toFixed(0)}M
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500">Avance financiero</p>
          <p className="text-2xl font-semibold text-gray-900 mt-1">
            {mockPaymentStates.reduce((acc, p) => acc + p.percentage, 0).toFixed(1)}%
          </p>
        </Card>
      </div>

      {/* Payment States List */}
      <div className="space-y-4">
        {mockPaymentStates.map((payment) => (
          <Card key={payment.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-gray-900">
                    Estado de Pago N°{payment.number}
                  </h3>
                  <Badge variant={getStatusVariant(payment.status)}>{payment.status}</Badge>
                </div>
                <p className="text-sm text-gray-600">{payment.period}</p>
              </div>
              
              <div className="text-right">
                <p className="text-2xl font-semibold text-gray-900">
                  ${(payment.amount / 1000000).toFixed(1)}M
                </p>
                <p className="text-sm text-gray-500">{payment.percentage}% del total</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
              <div>
                <span className="text-gray-500">Fecha presentación</span>
                <p className="font-medium text-gray-900">{payment.submittedDate}</p>
              </div>
              <div>
                <span className="text-gray-500">Presentado por</span>
                <p className="font-medium text-gray-900">{payment.submittedBy}</p>
              </div>
              <div>
                <span className="text-gray-500">Revisado por</span>
                <p className="font-medium text-gray-900">{payment.reviewedBy}</p>
              </div>
              <div>
                <span className="text-gray-500">Adjuntos</span>
                <p className="font-medium text-gray-900">{payment.attachments} archivos</p>
              </div>
            </div>

            {payment.observations && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-yellow-800">
                  <span className="font-medium">Observaciones: </span>
                  {payment.observations}
                </p>
              </div>
            )}

            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" icon={<Eye className="w-4 h-4" />}>
                Ver detalle
              </Button>
              <Button variant="secondary" size="sm" icon={<FileText className="w-4 h-4" />}>
                Descargar
              </Button>
              {payment.status === 'Aprobado' && (
                <Button variant="primary" size="sm">
                  Solicitar firmas
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Flow Info */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-gray-900 mb-3">Flujo de estados de pago</h3>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {['Subido por contratista', 'En revisión ITO', 'Observado / Aprobado', 'Firmado'].map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg whitespace-nowrap">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {i + 1}
                </div>
                <span className="text-sm font-medium text-gray-900">{step}</span>
              </div>
              {i < 3 && (
                <div className="w-8 h-0.5 bg-blue-300"></div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
