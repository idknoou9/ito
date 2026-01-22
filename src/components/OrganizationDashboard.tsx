import { useState } from 'react';
import { 
  Building2, 
  AlertCircle, 
  Clock, 
  CheckCircle,
  TrendingUp,
  FileText,
  Users,
  Activity
} from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockProjects } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

interface OrganizationDashboardProps {
  onNavigate: (view: any, projectId?: string) => void;
}

export function OrganizationDashboard({ onNavigate }: OrganizationDashboardProps) {
  const activeProjects = mockProjects.filter(p => p.status === 'En ejecución');
  const totalPending = 24; // Pendientes críticos globales

  const projectsByStage = [
    { stage: 'Excavación', count: 2 },
    { stage: 'Fundaciones', count: 3 },
    { stage: 'Obra Gruesa', count: 5 },
    { stage: 'Terminaciones', count: 2 },
    { stage: 'Instalaciones', count: 3 }
  ];

  const monthlyActivity = [
    { mes: 'Ene', observaciones: 45, rdis: 12, protocolos: 28 },
    { mes: 'Feb', observaciones: 38, rdis: 15, protocolos: 32 },
    { mes: 'Mar', observaciones: 52, rdis: 18, protocolos: 35 },
    { mes: 'Abr', observaciones: 41, rdis: 10, protocolos: 30 },
    { mes: 'May', observaciones: 35, rdis: 8, protocolos: 25 }
  ];

  const recentActivity = [
    { id: '1', time: 'Hace 5 min', user: 'Carlos Mendoza', action: 'aprobó protocolo', target: 'PROT-045 - Hormigonado Losa', project: 'Edificio Costanera' },
    { id: '2', time: 'Hace 12 min', user: 'Juan Pérez', action: 'respondió RDI', target: 'RDI-023 - Modificación vigas', project: 'Centro Logístico' },
    { id: '3', time: 'Hace 25 min', user: 'Ana Silva', action: 'subió EEPP', target: 'EP-005 Mayo 2026', project: 'Edificio Costanera' },
    { id: '4', time: 'Hace 1 hora', user: 'María González', action: 'levantó observación', target: 'OBS-156 - Terminación muros', project: 'Mall La Florida' },
    { id: '5', time: 'Hace 2 horas', user: 'Pedro Lagos', action: 'cerró observación', target: 'OBS-142 - Instalación eléctrica', project: 'Edificio Costanera' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard General</h1>
        <p className="text-sm text-gray-500 mt-1">Vista general de la organización</p>
      </div>

      {/* KPIs principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Proyectos activos</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{activeProjects.length}</p>
              <p className="text-xs text-gray-500 mt-1">En ejecución</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pendientes críticos</p>
              <p className="text-3xl font-bold text-red-600 mt-2">{totalPending}</p>
              <p className="text-xs text-gray-500 mt-1">Requieren acción</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Firmas pendientes</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">12</p>
              <p className="text-xs text-gray-500 mt-1">Documentos por firmar</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avance promedio</p>
              <p className="text-3xl font-bold text-green-600 mt-2">68%</p>
              <p className="text-xs text-gray-500 mt-1">Todos los proyectos</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Proyectos activos */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Proyectos activos</h2>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => onNavigate('projects')}
          >
            Ver todos
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {activeProjects.slice(0, 4).map((project) => (
            <div
              key={project.id}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all cursor-pointer"
              onClick={() => onNavigate('project-detail', project.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{project.name}</h3>
                  <p className="text-sm text-gray-500">{project.client}</p>
                </div>
                <Badge variant="success">{project.status}</Badge>
              </div>
              
              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{project.currentStage}</span>
                  <span className="font-medium text-blue-600">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  3 obs. críticas
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  2 RDI pendientes
                </span>
                <span className="flex items-center gap-1">
                  <FileText className="w-3 h-3" />
                  1 firma
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Proyectos por etapa */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Proyectos por etapa</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={projectsByStage}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="stage" angle={-45} textAnchor="end" height={100} fontSize={12} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3B82F6" name="Proyectos" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Actividad mensual */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Actividad mensual</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="observaciones" stroke="#EF4444" strokeWidth={2} name="Observaciones" />
              <Line type="monotone" dataKey="rdis" stroke="#F59E0B" strokeWidth={2} name="RDIs" />
              <Line type="monotone" dataKey="protocolos" stroke="#10B981" strokeWidth={2} name="Protocolos" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Actividad reciente */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Activity className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Actividad reciente</h2>
        </div>

        <div className="space-y-4">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">{activity.user}</span>
                  {' '}{activity.action}{' '}
                  <span className="font-medium">{activity.target}</span>
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">{activity.time}</span>
                  <span className="text-xs text-gray-300">•</span>
                  <span className="text-xs text-gray-500">{activity.project}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
