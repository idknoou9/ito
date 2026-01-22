import { useState } from 'react';
import { 
  Inbox, 
  FileText, 
  AlertCircle, 
  MessageSquare, 
  CheckSquare,
  DollarSign,
  TrendingUp,
  Filter,
  Eye
} from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

interface ReviewInboxProps {
  onNavigate: (view: any, projectId?: string, itemId?: string) => void;
}

export function ReviewInbox({ onNavigate }: ReviewInboxProps) {
  const [filter, setFilter] = useState('all');

  const pendingItems = [
    {
      id: '1',
      type: 'plano',
      title: 'Planos estructurales Rev 05',
      project: 'Edificio Costanera Business',
      projectId: '1',
      urgency: 'high',
      date: '2026-01-12',
      assignedTo: 'Carlos Mendoza',
      module: 'Planos'
    },
    {
      id: '2',
      type: 'protocolo',
      title: 'Protocolo hormigonado Piso 8',
      project: 'Edificio Costanera Business',
      projectId: '1',
      urgency: 'high',
      date: '2026-01-13',
      assignedTo: 'María González',
      module: 'Calidad'
    },
    {
      id: '3',
      type: 'rdi',
      title: 'RDI-023: Modificación vigas 2do piso',
      project: 'Centro Logístico San Bernardo',
      projectId: '2',
      urgency: 'medium',
      date: '2026-01-10',
      assignedTo: 'Carlos Mendoza',
      module: 'RDI'
    },
    {
      id: '4',
      type: 'observation',
      title: 'OBS-142: Solicita cierre - Instalación eléctrica',
      project: 'Mall La Florida',
      projectId: '3',
      urgency: 'medium',
      date: '2026-01-11',
      assignedTo: 'Pedro Lagos',
      module: 'Observaciones'
    },
    {
      id: '5',
      type: 'eepp',
      title: 'EEPP Mayo 2026 - En revisión',
      project: 'Edificio Costanera Business',
      projectId: '1',
      urgency: 'high',
      date: '2026-01-09',
      assignedTo: 'Carlos Mendoza',
      module: 'EEPP'
    },
    {
      id: '6',
      type: 'change',
      title: 'AO-003: Modificación altura cielo piso 12',
      project: 'Edificio Costanera Business',
      projectId: '1',
      urgency: 'low',
      date: '2026-01-08',
      assignedTo: 'Ana Silva',
      module: 'Cambios'
    },
    {
      id: '7',
      type: 'firma',
      title: 'Acta de reunión - Reunión coordinación',
      project: 'Centro Logístico San Bernardo',
      projectId: '2',
      urgency: 'medium',
      date: '2026-01-14',
      assignedTo: 'María González',
      module: 'Documentos'
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'plano': return <FileText className="w-5 h-5" />;
      case 'protocolo': return <CheckSquare className="w-5 h-5" />;
      case 'rdi': return <MessageSquare className="w-5 h-5" />;
      case 'observation': return <AlertCircle className="w-5 h-5" />;
      case 'eepp': return <DollarSign className="w-5 h-5" />;
      case 'change': return <TrendingUp className="w-5 h-5" />;
      case 'firma': return <FileText className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'low': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'plano': return 'Plano';
      case 'protocolo': return 'Protocolo';
      case 'rdi': return 'RDI';
      case 'observation': return 'Observación';
      case 'eepp': return 'Estado de Pago';
      case 'change': return 'Cambio';
      case 'firma': return 'Firma';
      default: return type;
    }
  };

  const filteredItems = filter === 'all' 
    ? pendingItems 
    : pendingItems.filter(item => item.type === filter);

  const stats = {
    all: pendingItems.length,
    plano: pendingItems.filter(i => i.type === 'plano').length,
    protocolo: pendingItems.filter(i => i.type === 'protocolo').length,
    rdi: pendingItems.filter(i => i.type === 'rdi').length,
    observation: pendingItems.filter(i => i.type === 'observation').length,
    eepp: pendingItems.filter(i => i.type === 'eepp').length,
    change: pendingItems.filter(i => i.type === 'change').length,
    firma: pendingItems.filter(i => i.type === 'firma').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Inbox className="w-7 h-7 text-blue-600" />
          <h1 className="text-2xl font-semibold text-gray-900">Bandeja de revisión</h1>
        </div>
        <p className="text-sm text-gray-500">Todos los pendientes que requieren tu acción</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        <button
          onClick={() => setFilter('all')}
          className={`p-3 rounded-lg border-2 transition-all ${
            filter === 'all' 
              ? 'border-blue-600 bg-blue-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-gray-900">{stats.all}</p>
          <p className="text-xs text-gray-600 mt-1">Todos</p>
        </button>

        <button
          onClick={() => setFilter('plano')}
          className={`p-3 rounded-lg border-2 transition-all ${
            filter === 'plano' 
              ? 'border-blue-600 bg-blue-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-blue-600">{stats.plano}</p>
          <p className="text-xs text-gray-600 mt-1">Planos</p>
        </button>

        <button
          onClick={() => setFilter('protocolo')}
          className={`p-3 rounded-lg border-2 transition-all ${
            filter === 'protocolo' 
              ? 'border-blue-600 bg-blue-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-green-600">{stats.protocolo}</p>
          <p className="text-xs text-gray-600 mt-1">Protocolos</p>
        </button>

        <button
          onClick={() => setFilter('rdi')}
          className={`p-3 rounded-lg border-2 transition-all ${
            filter === 'rdi' 
              ? 'border-blue-600 bg-blue-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-orange-600">{stats.rdi}</p>
          <p className="text-xs text-gray-600 mt-1">RDIs</p>
        </button>

        <button
          onClick={() => setFilter('observation')}
          className={`p-3 rounded-lg border-2 transition-all ${
            filter === 'observation' 
              ? 'border-blue-600 bg-blue-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-red-600">{stats.observation}</p>
          <p className="text-xs text-gray-600 mt-1">Obs.</p>
        </button>

        <button
          onClick={() => setFilter('eepp')}
          className={`p-3 rounded-lg border-2 transition-all ${
            filter === 'eepp' 
              ? 'border-blue-600 bg-blue-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-green-600">{stats.eepp}</p>
          <p className="text-xs text-gray-600 mt-1">EEPP</p>
        </button>

        <button
          onClick={() => setFilter('change')}
          className={`p-3 rounded-lg border-2 transition-all ${
            filter === 'change' 
              ? 'border-blue-600 bg-blue-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-purple-600">{stats.change}</p>
          <p className="text-xs text-gray-600 mt-1">Cambios</p>
        </button>

        <button
          onClick={() => setFilter('firma')}
          className={`p-3 rounded-lg border-2 transition-all ${
            filter === 'firma' 
              ? 'border-blue-600 bg-blue-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <p className="text-2xl font-bold text-indigo-600">{stats.firma}</p>
          <p className="text-xs text-gray-600 mt-1">Firmas</p>
        </button>
      </div>

      {/* Lista de pendientes */}
      <Card className="overflow-hidden">
        <div className="divide-y divide-gray-200">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={() => onNavigate(item.module.toLowerCase(), item.projectId, item.id)}
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  item.urgency === 'high' ? 'bg-red-100 text-red-600' :
                  item.urgency === 'medium' ? 'bg-orange-100 text-orange-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {getIcon(item.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{item.project}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge variant="neutral" size="sm">{getTypeLabel(item.type)}</Badge>
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${getUrgencyColor(item.urgency)}`}>
                        {item.urgency === 'high' ? 'Urgente' : item.urgency === 'medium' ? 'Media' : 'Baja'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>Asignado a: {item.assignedTo}</span>
                    <span>•</span>
                    <span>Fecha: {item.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-blue-600 hover:text-blue-700">
                      <Eye className="w-3 h-3" />
                      Revisar
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {filteredItems.length === 0 && (
        <Card className="p-12">
          <div className="text-center">
            <Inbox className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay pendientes en esta categoría
            </h3>
            <p className="text-sm text-gray-500">
              Todos los items han sido procesados
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
