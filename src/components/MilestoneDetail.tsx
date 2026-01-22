import { useState, useEffect } from 'react';
import {
  CheckCircle,
  XCircle,
  Clock,
  Upload,
  Eye,
  AlertCircle,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  ChevronDown,
  ChevronRight,
  Plus
} from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { MilestoneChecklistModal } from './MilestoneChecklistModal';
import { api } from '../utils/api';

interface MilestoneDetailProps {
  milestoneId: string;
  projectId: string;
  onNavigate: (view: string, itemId?: string) => void;
}

export function MilestoneDetail({ milestoneId, projectId, onNavigate }: MilestoneDetailProps) {
  const [milestone, setMilestone] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('Documentales');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showItemModal, setShowItemModal] = useState(false);

  useEffect(() => {
    loadMilestone();
  }, [milestoneId]);

  const loadMilestone = async () => {
    try {
      setLoading(true);
      const response = await api.milestones.list(projectId);
      if (response.success) {
        const found = response.data.find((m: any) => m.id === milestoneId);
        setMilestone(found);
      }
    } catch (error) {
      console.error('Error loading milestone:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Aprobado':
      case 'Conforme':
        return 'success';
      case 'En revisión':
      case 'Recibido':
        return 'warning';
      case 'Observado':
      case 'No conforme':
        return 'error';
      default:
        return 'neutral';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Aprobado':
      case 'Conforme':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'Observado':
      case 'No conforme':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'En revisión':
      case 'Recibido':
        return <Clock className="w-5 h-5 text-orange-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const categories = milestone?.checklistItems 
    ? [...new Set(milestone.checklistItems.map((item: any) => item.category))]
    : [];

  const itemsByCategory = milestone?.checklistItems?.filter(
    (item: any) => item.category === activeCategory
  ) || [];

  const getCategoryStats = (category: string) => {
    const items = milestone?.checklistItems?.filter((item: any) => item.category === category) || [];
    const total = items.length;
    const approved = items.filter((item: any) => 
      item.status === 'Aprobado' || item.status === 'Conforme'
    ).length;
    const pending = items.filter((item: any) => item.status === 'Pendiente').length;
    const critical = items.filter((item: any) => item.isCritical && item.status !== 'Aprobado' && item.status !== 'Conforme').length;
    
    return { total, approved, pending, critical, progress: total > 0 ? Math.round((approved / total) * 100) : 0 };
  };

  if (loading || !milestone) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Cargando hito...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <button onClick={() => onNavigate('milestones')} className="hover:text-blue-600">
          Hitos y Control
        </button>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900">{milestone.name}</span>
      </div>

      {/* Header del hito */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-semibold text-gray-900">{milestone.name}</h1>
              <Badge variant={getStatusColor(milestone.status)}>{milestone.status}</Badge>
            </div>
            <p className="text-sm text-gray-500">{milestone.code}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-gray-900">{milestone.progress}%</p>
            <p className="text-xs text-gray-500">Avance total</p>
          </div>
        </div>

        {/* Barra de progreso */}
        <div className="mb-6">
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all ${
                milestone.progress === 100
                  ? 'bg-green-500'
                  : milestone.progress > 50
                  ? 'bg-orange-500'
                  : 'bg-blue-500'
              }`}
              style={{ width: `${milestone.progress}%` }}
            />
          </div>
        </div>

        {/* Stats por categoría */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((category: string) => {
            const stats = getCategoryStats(category);
            return (
              <div key={category} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{category}</h3>
                  <span className="text-xs text-gray-500">{stats.progress}%</span>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total:</span>
                    <span className="font-medium text-gray-900">{stats.total}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Aprobados:</span>
                    <span className="font-medium text-green-600">{stats.approved}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Pendientes:</span>
                    <span className="font-medium text-orange-600">{stats.pending}</span>
                  </div>
                  {stats.critical > 0 && (
                    <div className="flex items-center justify-between text-red-600">
                      <span className="font-medium">Críticos pendientes:</span>
                      <span className="font-bold">{stats.critical}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Tabs de categorías */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6 overflow-x-auto">
          {categories.map((category: string) => {
            const stats = getCategoryStats(category);
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap flex items-center gap-2 ${
                  activeCategory === category
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {category}
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  activeCategory === category
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {stats.approved}/{stats.total}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Lista de ítems del checklist */}
      <div className="space-y-3">
        {itemsByCategory.map((item: any, index: number) => (
          <Card
            key={index}
            className="p-4 hover:shadow-md transition-all cursor-pointer"
            onClick={() => {
              setSelectedItem(item);
              setShowItemModal(true);
            }}
          >
            <div className="flex items-start gap-4">
              {/* Icono de estado */}
              <div className="flex-shrink-0 mt-0.5">
                {getStatusIcon(item.status)}
              </div>

              {/* Contenido */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">{item.name}</h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant={getStatusColor(item.status)} size="sm">
                        {item.status}
                      </Badge>
                      {item.isCritical && (
                        <span className="text-xs px-2 py-0.5 bg-red-100 text-red-700 rounded-full font-medium">
                          Crítico
                        </span>
                      )}
                      {item.photoRequired && (
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <ImageIcon className="w-3 h-3" />
                          Foto requerida
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Acciones rápidas */}
                  <div className="flex items-center gap-2">
                    {item.documentId && (
                      <Button variant="ghost" size="sm" icon={<FileText className="w-4 h-4" />}>
                        Ver doc
                      </Button>
                    )}
                    {item.photos && item.photos.length > 0 && (
                      <div className="flex items-center gap-1 text-xs text-gray-600">
                        <ImageIcon className="w-4 h-4" />
                        <span>{item.photos.length}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Comentarios si existen */}
                {item.comments && (
                  <div className="mt-2 p-2 bg-gray-50 rounded text-sm text-gray-700 flex items-start gap-2">
                    <MessageSquare className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{item.comments}</span>
                  </div>
                )}

                {/* Fecha de completado */}
                {item.completedAt && (
                  <div className="mt-2 text-xs text-gray-500">
                    Completado: {new Date(item.completedAt).toLocaleDateString()} por {item.completedBy}
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}

        {itemsByCategory.length === 0 && (
          <Card className="p-12 text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay ítems en esta categoría
            </h3>
            <p className="text-sm text-gray-500">
              Los ítems aparecerán aquí cuando se agreguen al checklist
            </p>
          </Card>
        )}
      </div>

      {/* Leyenda de estados */}
      <Card className="p-4 bg-gray-50">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Estados del checklist</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-400" />
            <span>Pendiente</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span>Recibido</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span>En revisión</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span>Observado</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span>Aprobado/Conforme</span>
          </div>
        </div>
      </Card>

      {/* Modal de detalle de ítem (simplificado - se puede expandir) */}
      {showItemModal && selectedItem && (
        <MilestoneChecklistModal
          item={selectedItem}
          projectId={projectId}
          onClose={() => {
            setShowItemModal(false);
            setSelectedItem(null);
          }}
          onSave={(updatedItem) => {
            console.log('Saving checklist item:', updatedItem);
            // Aquí se actualizaría el ítem en la BD
            setShowItemModal(false);
            setSelectedItem(null);
            loadMilestone();
          }}
          onCreateObservation={(ncData) => {
            console.log('Creating NC from checklist:', ncData);
            // Aquí se crearía la NC y se navega a observaciones
            alert('Observación/NC creada exitosamente');
            onNavigate('observations');
          }}
        />
      )}
    </div>
  );
}