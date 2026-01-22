import { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  ChevronRight,
  FileText,
  MapPin,
  Shield
} from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { api } from '../utils/api';

interface MilestonesControlProps {
  projectId: string;
  onNavigate: (view: string, itemId?: string) => void;
}

// Hitos estándar para ITO
const standardMilestones = [
  { name: 'Anteproyecto', order: 1, icon: FileText },
  { name: 'Inicio de Obras', order: 2, icon: MapPin },
  { name: 'Excavación', order: 3, icon: MapPin },
  { name: 'Fundación', order: 4, icon: MapPin },
  { name: 'Obra Gruesa', order: 5, icon: MapPin },
  { name: 'Terminaciones', order: 6, icon: MapPin },
  { name: 'Recepción/Cierre', order: 7, icon: CheckCircle },
];

export function MilestonesControl({ projectId, onNavigate }: MilestonesControlProps) {
  const [milestones, setMilestones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMilestones();
  }, [projectId]);

  const loadMilestones = async () => {
    try {
      setLoading(true);
      const response = await api.milestones.list(projectId);
      
      if (response.success && response.data.length > 0) {
        setMilestones(response.data);
      } else {
        // Crear hitos estándar si no existen
        await initializeStandardMilestones();
      }
    } catch (error) {
      console.error('Error loading milestones:', error);
    } finally {
      setLoading(false);
    }
  };

  const initializeStandardMilestones = async () => {
    try {
      const createdMilestones = [];
      
      for (const milestone of standardMilestones) {
        const data = {
          code: `HITO-${milestone.order}`,
          name: milestone.name,
          order: milestone.order,
          progress: 0,
          status: 'Pendiente',
          criticalPending: 0,
          checklistItems: getChecklistForMilestone(milestone.name)
        };
        
        const response = await api.milestones.create(projectId, data);
        if (response.success) {
          createdMilestones.push(response.data);
        }
      }
      
      setMilestones(createdMilestones);
    } catch (error) {
      console.error('Error initializing milestones:', error);
    }
  };

  const getChecklistForMilestone = (milestoneName: string) => {
    // Retorna checklist específico por hito
    // Para "Inicio de Obras" tiene el checklist completo del blueprint
    if (milestoneName === 'Inicio de Obras') {
      return [
        // Habilitantes Documentales
        { name: 'Acta de entrega de terreno', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Contrato de ejecución de obras', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Apertura del Libro de Obras', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Permiso de edificación vigente', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Resolución aprobación proyecto', category: 'Documentales', status: 'Pendiente', isCritical: false, photoRequired: false },
        { name: 'Planos aprobados y timbrados', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Especificaciones técnicas', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Programa de trabajo / Gantt', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Presupuesto oficial', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Garantías (fiel cumplimiento, anticipo)', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Designación profesionales responsables', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Libro asistencia / nómina personal', category: 'Documentales', status: 'Pendiente', isCritical: false, photoRequired: false },
        { name: 'Plan de seguridad y salud en el trabajo', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        { name: 'Acta de inicio de obras', category: 'Documentales', status: 'Pendiente', isCritical: true, photoRequired: false },
        
        // Entrega de Terreno
        { name: 'Reconocimiento del terreno', category: 'Terreno', status: 'Pendiente', isCritical: true, photoRequired: true },
        { name: 'Verificación de deslindes y límites', category: 'Terreno', status: 'Pendiente', isCritical: true, photoRequired: true },
        
        // Faenas y Seguridad
        { name: 'Instalación cierres perimetrales', category: 'Seguridad', status: 'Pendiente', isCritical: true, photoRequired: true },
        { name: 'Replanteo del proyecto', category: 'Seguridad', status: 'Pendiente', isCritical: true, photoRequired: true },
        { name: 'Accesos provisorios', category: 'Seguridad', status: 'Pendiente', isCritical: false, photoRequired: true },
        { name: 'Ubicación de faenas/bodegas', category: 'Seguridad', status: 'Pendiente', isCritical: false, photoRequired: true },
        { name: 'Instalación de faenas (ITO)', category: 'Seguridad', status: 'Pendiente', isCritical: false, photoRequired: true },
        { name: 'Señalización y medidas de seguridad', category: 'Seguridad', status: 'Pendiente', isCritical: true, photoRequired: true },
        { name: 'Baños, comedores, oficinas (habitabilidad)', category: 'Seguridad', status: 'Pendiente', isCritical: true, photoRequired: true },
      ];
    }
    return [];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completado': return 'success';
      case 'En proceso': return 'warning';
      case 'Observado': return 'error';
      default: return 'neutral';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completado': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'En proceso': return <Clock className="w-5 h-5 text-orange-600" />;
      case 'Observado': return <AlertCircle className="w-5 h-5 text-red-600" />;
      default: return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Cargando hitos...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Hitos y Control</h1>
        <p className="text-sm text-gray-500 mt-1">
          Vista general del avance por etapas del proyecto
        </p>
      </div>

      {/* Vista general de hitos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {milestones.sort((a, b) => a.order - b.order).map((milestone) => {
          const Icon = standardMilestones.find(m => m.name === milestone.name)?.icon || FileText;
          
          return (
            <Card
              key={milestone.id}
              className="p-5 hover:shadow-lg transition-all cursor-pointer group"
              onClick={() => onNavigate('milestone-detail', milestone.id)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    milestone.status === 'Completado' ? 'bg-green-100' :
                    milestone.status === 'En proceso' ? 'bg-orange-100' :
                    milestone.status === 'Observado' ? 'bg-red-100' :
                    'bg-gray-100'
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      milestone.status === 'Completado' ? 'text-green-600' :
                      milestone.status === 'En proceso' ? 'text-orange-600' :
                      milestone.status === 'Observado' ? 'text-red-600' :
                      'text-gray-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">{milestone.code}</p>
                    <h3 className="font-semibold text-gray-900 text-sm">{milestone.name}</h3>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-600">Avance</span>
                  <span className="text-xs font-semibold text-gray-900">{milestone.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all ${
                      milestone.progress === 100 ? 'bg-green-500' :
                      milestone.progress > 50 ? 'bg-orange-500' :
                      'bg-blue-500'
                    }`}
                    style={{ width: `${milestone.progress}%` }}
                  />
                </div>
              </div>

              {/* Status y pendientes */}
              <div className="flex items-center justify-between">
                <Badge variant={getStatusColor(milestone.status)} size="sm">
                  {milestone.status}
                </Badge>
                {milestone.criticalPending > 0 && (
                  <div className="flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="w-3 h-3" />
                    <span>{milestone.criticalPending} críticos</span>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Resumen general */}
      <Card className="p-6 bg-gray-50">
        <h3 className="font-semibold text-gray-900 mb-4">Resumen general</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {milestones.filter(m => m.status === 'Completado').length}
              </p>
              <p className="text-xs text-gray-600">Completados</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {milestones.filter(m => m.status === 'En proceso').length}
              </p>
              <p className="text-xs text-gray-600">En proceso</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {milestones.reduce((sum, m) => sum + m.criticalPending, 0)}
              </p>
              <p className="text-xs text-gray-600">Pendientes críticos</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(milestones.reduce((sum, m) => sum + m.progress, 0) / milestones.length) || 0}%
              </p>
              <p className="text-xs text-gray-600">Avance total</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
