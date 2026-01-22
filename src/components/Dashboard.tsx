import { 
  AlertCircle, 
  Calendar, 
  MessageSquare, 
  FileText, 
  TrendingUp,
  Clock,
  CheckCircle,
  DollarSign
} from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { useState, useEffect } from 'react';
import { CreateVisitModal } from './modals/CreateVisitModal';
import { CreateObservationModal } from './modals/CreateObservationModal';
import { UploadDocumentModal } from './modals/UploadDocumentModal';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { api } from '../utils/api';

interface DashboardProps {
  onNavigate: (view: any, projectId?: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [showObservationModal, setShowObservationModal] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [projects, setProjects] = useState<any[]>([]);
  const [observations, setObservations] = useState<any[]>([]);
  const [visits, setVisits] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Cargar proyectos
      const projectsRes = await api.projects.list();
      if (projectsRes.success) {
        setProjects(projectsRes.data);
        
        // Si hay proyectos, cargar datos del primer proyecto
        if (projectsRes.data.length > 0) {
          const projectId = projectsRes.data[0].id;
          
          const [obsRes, visitsRes, docsRes] = await Promise.all([
            api.observations.list(projectId),
            api.visits.list(projectId),
            api.documents.list(projectId)
          ]);
          
          if (obsRes.success) setObservations(obsRes.data);
          if (visitsRes.success) setVisits(visitsRes.data);
          if (docsRes.success) setDocuments(docsRes.data);
        }
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const project = projects[0] || {};

  // Datos para gráficos
  const observationsData = [
    { name: 'Ene', criticas: 12, medias: 25, bajas: 8 },
    { name: 'Feb', criticas: 8, medias: 20, bajas: 15 },
    { name: 'Mar', criticas: 15, medias: 30, bajas: 10 },
    { name: 'Abr', criticas: 10, medias: 18, bajas: 12 },
    { name: 'May', criticas: 5, medias: 12, bajas: 8 }
  ];

  const advanceData = [
    { mes: 'Ene', planificado: 10, real: 8 },
    { mes: 'Feb', planificado: 20, real: 18 },
    { mes: 'Mar', planificado: 35, real: 32 },
    { mes: 'Abr', planificado: 50, real: 48 },
    { mes: 'May', planificado: 65, real: 65 }
  ];

  const categoryData = [
    { name: 'Calidad', value: 45, color: '#3B82F6' },
    { name: 'Seguridad', value: 30, color: '#EF4444' },
    { name: 'Avance', value: 15, color: '#F59E0B' },
    { name: 'Medio Ambiente', value: 10, color: '#10B981' }
  ];

  const COLORS = ['#3B82F6', '#EF4444', '#F59E0B', '#10B981'];

  const openObservations = observations.filter(o => o.status !== 'Resuelta' && o.status !== 'Cerrada');
  const criticalObservations = openObservations.filter(o => o.severity === 'Crítica');
  const upcomingVisits = visits.filter(v => v.status === 'Programada');
  const openRDIs = documents.filter(r => r.status === 'Abierta');

  const recentActivity = [
    { id: 1, user: 'Carlos Mendoza', action: 'creó observación', item: 'Fisuras en columna C-12', time: '35 min ago', icon: AlertCircle, color: 'text-red-500' },
    { id: 2, user: 'Juan Pérez', action: 'subió documento', item: 'Protocolo Hormigón Losa Piso 8', time: '2 horas', icon: FileText, color: 'text-blue-500' },
    { id: 3, user: 'Carlos Mendoza', action: 'completó visita', item: 'Inspección estructura piso 8', time: '3 horas', icon: CheckCircle, color: 'text-green-500' },
    { id: 4, user: 'Ana Silva', action: 'comentó en observación', item: 'Falta baranda perimetral', time: '1 día', icon: MessageSquare, color: 'text-purple-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Resumen general de actividades</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Observaciones abiertas</p>
              <p className="text-3xl font-semibold text-gray-900 mt-1">{openObservations.length}</p>
              <p className="text-xs text-red-600 mt-1">{criticalObservations.length} críticas</p>
            </div>
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Próximas visitas</p>
              <p className="text-3xl font-semibold text-gray-900 mt-1">{upcomingVisits.length}</p>
              <p className="text-xs text-blue-600 mt-1">Esta semana</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">RDI pendientes</p>
              <p className="text-3xl font-semibold text-gray-900 mt-1">{openRDIs.length}</p>
              <p className="text-xs text-yellow-600 mt-1">Requieren respuesta</p>
            </div>
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Avance general</p>
              <p className="text-3xl font-semibold text-gray-900 mt-1">{project.progress}%</p>
              <p className="text-xs text-green-600 mt-1">Según programación</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Observaciones por severidad */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Observaciones por severidad</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={observationsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="criticas" fill="#EF4444" name="Críticas" />
              <Bar dataKey="medias" fill="#F59E0B" name="Medias" />
              <Bar dataKey="bajas" fill="#10B981" name="Bajas" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Avance planificado vs real */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Avance: Planificado vs Real</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={advanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="planificado" stroke="#94A3B8" strokeWidth={2} name="Planificado" />
              <Line type="monotone" dataKey="real" stroke="#3B82F6" strokeWidth={2} name="Real" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Distribución por categoría */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Observaciones por categoría</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* KPIs adicionales */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Métricas clave del mes</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Visitas realizadas</p>
                <p className="text-2xl font-bold text-blue-600">24</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Observaciones cerradas</p>
                <p className="text-2xl font-bold text-green-600">87%</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">RDIs pendientes</p>
                <p className="text-2xl font-bold text-orange-600">8</p>
              </div>
              <MessageSquare className="w-8 h-8 text-orange-600" />
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Documentos firmados</p>
                <p className="text-2xl font-bold text-purple-600">156</p>
              </div>
              <FileText className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Actividad reciente y Acciones rápidas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Actividad reciente</h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.user}</span> {activity.action}{' '}
                      <span className="font-medium">{activity.item}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Acciones rápidas</h2>
          <div className="space-y-2">
            <button 
              onClick={() => setShowVisitModal(true)}
              className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Nueva visita</span>
              </div>
            </button>
            <button 
              onClick={() => setShowObservationModal(true)}
              className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Nueva observación</span>
              </div>
            </button>
            <button 
              onClick={() => setShowDocumentModal(true)}
              className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Subir documento</span>
              </div>
            </button>
            <button 
              onClick={() => onNavigate('reports')}
              className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Generar informe</span>
              </div>
            </button>
          </div>
        </Card>
      </div>

      {/* Current Projects */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Proyectos activos</h2>
          <button 
            onClick={() => onNavigate('projects')}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Ver todos
          </button>
        </div>
        <div className="space-y-3">
          {projects.filter(p => p.status === 'En ejecución').map((proj) => (
            <div 
              key={proj.id}
              onClick={() => onNavigate('project-detail', proj.id)}
              className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{proj.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{proj.client}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <Badge variant="info" size="sm">{proj.currentStage}</Badge>
                    <span className="text-xs text-gray-500">{proj.inspector}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-gray-900">{proj.progress}%</p>
                  <p className="text-xs text-gray-500 mt-1">Avance</p>
                </div>
              </div>
              <div className="mt-3">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${proj.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Modals */}
      <CreateVisitModal 
        isOpen={showVisitModal} 
        onClose={() => setShowVisitModal(false)} 
      />
      <CreateObservationModal 
        isOpen={showObservationModal} 
        onClose={() => setShowObservationModal(false)} 
      />
      <UploadDocumentModal 
        isOpen={showDocumentModal} 
        onClose={() => setShowDocumentModal(false)} 
      />
    </div>
  );
}