import { useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  ClipboardList, 
  AlertCircle, 
  FileText, 
  MessageSquare, 
  CheckSquare, 
  DollarSign, 
  TrendingUp, 
  FileBarChart,
  Shield,
  Plus,
  Building2,
  MapPin,
  User
} from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { 
  mockProjects, 
  mockObservations, 
  mockVisits, 
  mockDocuments, 
  mockRDIs,
  mockPaymentStates,
  mockChanges,
  mockReports
} from '../data/mockData';

interface ProjectDetailProps {
  projectId: string | null;
  onNavigate: (view: any, projectId?: string, itemId?: string) => void;
}

type Tab = 'summary' | 'visits' | 'observations' | 'documents' | 'rdi' | 'quality' | 'payments' | 'changes' | 'reports' | 'audit';

export function ProjectDetail({ projectId, onNavigate }: ProjectDetailProps) {
  const [activeTab, setActiveTab] = useState<Tab>('summary');
  
  const project = mockProjects.find(p => p.id === projectId);
  if (!project) return <div>Proyecto no encontrado</div>;

  const projectObservations = mockObservations.filter(o => o.projectId === projectId);
  const projectVisits = mockVisits.filter(v => v.projectId === projectId);
  const projectDocuments = mockDocuments.filter(d => d.projectId === projectId);
  const projectRDIs = mockRDIs.filter(r => r.projectId === projectId);

  const tabs = [
    { id: 'summary', label: 'Resumen', icon: Building2 },
    { id: 'visits', label: 'Visitas', icon: Calendar, count: projectVisits.length },
    { id: 'observations', label: 'Observaciones', icon: AlertCircle, count: projectObservations.length },
    { id: 'documents', label: 'Documentos', icon: FileText, count: projectDocuments.length },
    { id: 'rdi', label: 'RDI/RFI', icon: MessageSquare, count: projectRDIs.length },
    { id: 'quality', label: 'Calidad', icon: CheckSquare },
    { id: 'payments', label: 'Estados de Pago', icon: DollarSign },
    { id: 'changes', label: 'Cambios', icon: TrendingUp },
    { id: 'reports', label: 'Informes', icon: FileBarChart },
    { id: 'audit', label: 'Auditoría', icon: Shield },
  ];

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'En ejecución': return 'success';
      case 'En planificación': return 'info';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button 
        onClick={() => onNavigate('projects')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Volver a proyectos</span>
      </button>

      {/* Project Header */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-semibold text-gray-900">{project.name}</h1>
              <Badge variant={getStatusVariant(project.status)}>{project.status}</Badge>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Building2 className="w-4 h-4" />
                <span>{project.client}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <User className="w-4 h-4" />
                <span>Inspector: {project.inspector}</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" icon={<Calendar className="w-4 h-4" />}>
              Nueva visita
            </Button>
            <Button variant="secondary" size="sm" icon={<AlertCircle className="w-4 h-4" />}>
              Nueva observación
            </Button>
            <Button variant="secondary" size="sm" icon={<FileText className="w-4 h-4" />}>
              Subir documento
            </Button>
            <Button variant="primary" size="sm" icon={<FileBarChart className="w-4 h-4" />}>
              Generar informe
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Avance general: <span className="font-medium text-gray-900">{project.currentStage}</span></span>
            <span className="font-semibold text-gray-900">{project.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-blue-600 h-3 rounded-full transition-all"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`flex items-center gap-2 pb-3 border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'summary' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Información general</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-500">Fecha inicio:</span>
                  <p className="font-medium text-gray-900 mt-1">{project.startDate}</p>
                </div>
                <div>
                  <span className="text-gray-500">Fecha término:</span>
                  <p className="font-medium text-gray-900 mt-1">{project.endDate}</p>
                </div>
                <div>
                  <span className="text-gray-500">Presupuesto:</span>
                  <p className="font-medium text-gray-900 mt-1">
                    ${(project.budget / 1000000).toFixed(0)} MM
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Estado actual</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-500">Observaciones críticas:</span>
                  <p className="font-medium text-red-600 mt-1">{project.criticalObservations}</p>
                </div>
                <div>
                  <span className="text-gray-500">Observaciones abiertas:</span>
                  <p className="font-medium text-yellow-600 mt-1">{project.openObservations}</p>
                </div>
                <div>
                  <span className="text-gray-500">Visitas realizadas:</span>
                  <p className="font-medium text-gray-900 mt-1">{projectVisits.filter(v => v.status === 'Completada').length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Documentación</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-500">Documentos totales:</span>
                  <p className="font-medium text-gray-900 mt-1">{projectDocuments.length}</p>
                </div>
                <div>
                  <span className="text-gray-500">RDI abiertas:</span>
                  <p className="font-medium text-gray-900 mt-1">{projectRDIs.filter(r => r.status === 'Abierta').length}</p>
                </div>
                <div>
                  <span className="text-gray-500">Informes generados:</span>
                  <p className="font-medium text-gray-900 mt-1">{mockReports.filter(r => r.projectId === projectId).length}</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'visits' && (
          <div className="space-y-4">
            {projectVisits.map((visit) => (
              <Card 
                key={visit.id} 
                className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => onNavigate('visit-detail', projectId, visit.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-medium text-gray-900">{visit.objective}</h3>
                      <Badge variant={visit.status === 'Completada' ? 'success' : 'info'}>
                        {visit.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{visit.date} • {visit.time}</span>
                      <span>Etapa: {visit.stage}</span>
                      <span>{visit.observationsCount} observaciones</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'observations' && (
          <div className="space-y-4">
            {projectObservations.map((obs) => (
              <Card 
                key={obs.id} 
                className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => onNavigate('observation-detail', projectId, obs.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-medium text-gray-900">{obs.title}</h3>
                      <Badge variant={
                        obs.severity === 'Crítica' ? 'danger' : 
                        obs.severity === 'Media' ? 'warning' : 'neutral'
                      }>
                        {obs.severity}
                      </Badge>
                      <Badge variant={
                        obs.status === 'Abierta' ? 'danger' :
                        obs.status === 'En proceso' ? 'warning' :
                        obs.status === 'Resuelta' ? 'success' : 'neutral'
                      }>
                        {obs.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{obs.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{obs.category}</span>
                      <span>•</span>
                      <span>{obs.location}</span>
                      <span>•</span>
                      <span>Vence: {obs.dueDate}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="space-y-4">
            {projectDocuments.map((doc) => (
              <Card key={doc.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{doc.name}</h3>
                      <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                        <span>{doc.category}</span>
                        <span>•</span>
                        <span>{doc.version}</span>
                        <span>•</span>
                        <span>{doc.size}</span>
                        <span>•</span>
                        <span>{doc.uploadDate}</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant={
                    doc.status === 'Aprobado' ? 'success' :
                    doc.status === 'En revisión' ? 'warning' :
                    doc.status === 'Observado' ? 'danger' : 'info'
                  }>
                    {doc.status}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'rdi' && (
          <div className="space-y-4">
            {projectRDIs.map((rdi) => (
              <Card 
                key={rdi.id} 
                className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => onNavigate('rdi-detail', projectId, rdi.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-sm text-gray-500">{rdi.code}</span>
                      <h3 className="font-medium text-gray-900">{rdi.subject}</h3>
                      <Badge variant={
                        rdi.status === 'Abierta' ? 'danger' :
                        rdi.status === 'Respondida' ? 'success' : 'neutral'
                      }>
                        {rdi.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{rdi.discipline}</span>
                      <span>•</span>
                      <span>Requiere respuesta: {rdi.requiredDate}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}