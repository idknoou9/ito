import { useState, useEffect } from 'react';
import {
  FileText,
  Image as ImageIcon,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Plus,
  Send,
  Download,
  Eye,
  ChevronRight,
  Filter,
  Search,
  MessageSquare,
  Calendar,
  User,
  Upload
} from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { api } from '../utils/api';

interface PreProjectModuleProps {
  projectId: string;
  onNavigate: (view: string, itemId?: string) => void;
}

type Section = 'habilitantes' | 'planos' | 'interferencias';

export function PreProjectModule({ projectId, onNavigate }: PreProjectModuleProps) {
  const [activeSection, setActiveSection] = useState<Section>('habilitantes');
  const [enablers, setEnablers] = useState<any[]>([]);
  const [drawingReviews, setDrawingReviews] = useState<any[]>([]);
  const [issues, setIssues] = useState<any[]>([]);
  const [showEnablerModal, setShowEnablerModal] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [projectId]);

  const loadData = async () => {
    try {
      setLoading(true);
      // Simular carga de datos (se puede conectar a API real)
      
      // Habilitantes para inicio
      setEnablers([
        { id: '1', name: 'Estudio de mecánica de suelos', status: 'Aprobado', dueDate: '2026-01-15' },
        { id: '2', name: 'Informe topográfico', status: 'En revisión', dueDate: '2026-01-20' },
        { id: '3', name: 'Factibilidad de servicios (agua, luz, alcantarillado)', status: 'Pendiente', dueDate: '2026-01-25' },
        { id: '4', name: 'Certificado de informaciones previas (CIP)', status: 'Aprobado', dueDate: '2026-01-10' },
        { id: '5', name: 'Anteproyecto de arquitectura aprobado', status: 'Observado', dueDate: '2026-01-22' },
      ]);

      // Revisión de planos por especialidad
      setDrawingReviews([
        { id: '1', discipline: 'ARQ', setCode: 'SET-ARQ-001', revision: 'R2', status: 'Aprobado', reviewDate: '2026-01-18' },
        { id: '2', discipline: 'EST', setCode: 'SET-EST-001', revision: 'R1', status: 'En revisión', reviewDate: null },
        { id: '3', discipline: 'MEP', setCode: 'SET-MEP-001', revision: 'R0', status: 'Observado', reviewDate: '2026-01-19' },
        { id: '4', discipline: 'ESP', setCode: 'SET-ESP-001', revision: 'R0', status: 'Pendiente', reviewDate: null },
      ]);

      // Interferencias / Hallazgos
      setIssues([
        {
          id: '1',
          code: 'ISS-001',
          title: 'Interferencia entre viga y ducto de ventilación',
          discipline: 'EST',
          severity: 'Alta',
          status: 'Abierta',
          responsible: 'Ingeniero Estructural',
          assignedTo: 'Juan Pérez',
          dueDate: '2026-01-28',
          relatedDrawings: ['E-02', 'M-03']
        },
        {
          id: '2',
          code: 'ISS-002',
          title: 'Falta definición de detalles constructivos en fachada',
          discipline: 'ARQ',
          severity: 'Media',
          status: 'En proceso',
          responsible: 'Arquitecto',
          assignedTo: 'María González',
          dueDate: '2026-01-30',
          relatedDrawings: ['A-05']
        },
        {
          id: '3',
          code: 'ISS-003',
          title: 'Coordinación de redes sanitarias con estructura',
          discipline: 'MEP',
          severity: 'Alta',
          status: 'Abierta',
          responsible: 'Ingeniero Sanitario',
          assignedTo: 'Carlos Rodríguez',
          dueDate: '2026-01-26',
          relatedDrawings: ['S-01', 'E-01']
        },
      ]);

    } catch (error) {
      console.error('Error loading pre-project data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Aprobado':
      case 'Resuelta':
      case 'Cerrada':
        return 'success';
      case 'En revisión':
      case 'En proceso':
        return 'warning';
      case 'Observado':
      case 'Abierta':
        return 'error';
      default:
        return 'neutral';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Alta':
      case 'Crítica':
        return 'error';
      case 'Media':
        return 'warning';
      case 'Baja':
        return 'neutral';
      default:
        return 'neutral';
    }
  };

  const getDisciplineLabel = (discipline: string) => {
    const labels: Record<string, string> = {
      ARQ: 'Arquitectura',
      EST: 'Estructura',
      MEP: 'MEP',
      ESP: 'Especialidades'
    };
    return labels[discipline] || discipline;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Cargando anteproyecto...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Anteproyecto / Coordinación</h1>
        <p className="text-sm text-gray-500 mt-1">
          Revisión documental, planos y coordinación de especialidades
        </p>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{enablers.length}</p>
              <p className="text-xs text-gray-600">Habilitantes</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{drawingReviews.length}</p>
              <p className="text-xs text-gray-600">Sets de planos</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {issues.filter(i => i.status === 'Abierta' || i.status === 'En proceso').length}
              </p>
              <p className="text-xs text-gray-600">Interferencias abiertas</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          <button
            onClick={() => setActiveSection('habilitantes')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeSection === 'habilitantes'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Habilitantes para inicio
          </button>
          <button
            onClick={() => setActiveSection('planos')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeSection === 'planos'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Revisión de Planos
          </button>
          <button
            onClick={() => setActiveSection('interferencias')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeSection === 'interferencias'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Interferencias / Hallazgos
          </button>
        </nav>
      </div>

      {/* Content */}
      <div>
        {/* HABILITANTES PARA INICIO */}
        {activeSection === 'habilitantes' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-900">Documentos requeridos para inicio de obras</h3>
              <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />}>
                Agregar habilitante
              </Button>
            </div>

            <div className="space-y-3">
              {enablers.map((enabler) => (
                <Card
                  key={enabler.id}
                  className="p-4 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => {
                    setSelectedItem(enabler);
                    setShowEnablerModal(true);
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-2">{enabler.name}</h4>
                      <div className="flex items-center gap-3 flex-wrap">
                        <Badge variant={getStatusColor(enabler.status)} size="sm">
                          {enabler.status}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>Vence: {new Date(enabler.dueDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {enabler.documentId && (
                        <Button variant="ghost" size="sm" icon={<Eye className="w-4 h-4" />}>
                          Ver
                        </Button>
                      )}
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* REVISIÓN DE PLANOS */}
        {activeSection === 'planos' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-900">Sets de planos por especialidad</h3>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" icon={<Filter className="w-4 h-4" />}>
                  Filtrar
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {drawingReviews.map((review) => (
                <Card
                  key={review.id}
                  className="p-4 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => onNavigate('planos')}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-sm ${
                        review.discipline === 'ARQ' ? 'bg-blue-100 text-blue-700' :
                        review.discipline === 'EST' ? 'bg-red-100 text-red-700' :
                        review.discipline === 'MEP' ? 'bg-green-100 text-green-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {review.discipline}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">
                          {getDisciplineLabel(review.discipline)}
                        </h4>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="text-xs text-gray-600">{review.setCode}</span>
                          <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-700 rounded">
                            {review.revision}
                          </span>
                          <Badge variant={getStatusColor(review.status)} size="sm">
                            {review.status}
                          </Badge>
                          {review.reviewDate && (
                            <span className="text-xs text-gray-500">
                              Revisado: {new Date(review.reviewDate).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* INTERFERENCIAS / HALLAZGOS */}
        {activeSection === 'interferencias' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-900">Issue List - Coordinación entre especialidades</h3>
              <Button
                variant="primary"
                size="sm"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => {
                  setSelectedItem(null);
                  setShowIssueModal(true);
                }}
              >
                Crear hallazgo
              </Button>
            </div>

            <div className="space-y-3">
              {issues.map((issue) => (
                <Card
                  key={issue.id}
                  className="p-4 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => {
                    setSelectedItem(issue);
                    setShowIssueModal(true);
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      issue.severity === 'Alta' || issue.severity === 'Crítica' ? 'bg-red-100' :
                      issue.severity === 'Media' ? 'bg-orange-100' :
                      'bg-gray-100'
                    }`}>
                      <AlertTriangle className={`w-5 h-5 ${
                        issue.severity === 'Alta' || issue.severity === 'Crítica' ? 'text-red-600' :
                        issue.severity === 'Media' ? 'text-orange-600' :
                        'text-gray-600'
                      }`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-mono text-gray-500">{issue.code}</span>
                            <Badge variant={getSeverityColor(issue.severity)} size="sm">
                              {issue.severity}
                            </Badge>
                          </div>
                          <h4 className="font-medium text-gray-900 mb-1">{issue.title}</h4>
                        </div>
                        <Badge variant={getStatusColor(issue.status)} size="sm">
                          {issue.status}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 flex-wrap text-xs text-gray-600 mb-2">
                        <div className="flex items-center gap-1">
                          <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${
                            issue.discipline === 'ARQ' ? 'bg-blue-100 text-blue-700' :
                            issue.discipline === 'EST' ? 'bg-red-100 text-red-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {issue.discipline}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          <span>{issue.assignedTo}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>Vence: {new Date(issue.dueDate).toLocaleDateString()}</span>
                        </div>
                      </div>

                      {issue.relatedDrawings && issue.relatedDrawings.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <ImageIcon className="w-3 h-3" />
                          <span>Planos: {issue.relatedDrawings.join(', ')}</span>
                        </div>
                      )}
                    </div>

                    <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  </div>
                </Card>
              ))}
            </div>

            {issues.length === 0 && (
              <Card className="p-12 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No hay interferencias registradas
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Cuando se detecten interferencias en la coordinación de planos, aparecerán aquí
                </p>
                <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />}>
                  Crear primer hallazgo
                </Button>
              </Card>
            )}
          </div>
        )}
      </div>

      {/* Modal: Habilitante (Documento) */}
      {showEnablerModal && selectedItem && (
        <EnablerModal
          enabler={selectedItem}
          onClose={() => {
            setShowEnablerModal(false);
            setSelectedItem(null);
          }}
          onSave={(data) => {
            console.log('Saving enabler:', data);
            setShowEnablerModal(false);
            setSelectedItem(null);
            loadData();
          }}
        />
      )}

      {/* Modal: Interferencia/Hallazgo */}
      {showIssueModal && (
        <IssueModal
          issue={selectedItem}
          projectId={projectId}
          onClose={() => {
            setShowIssueModal(false);
            setSelectedItem(null);
          }}
          onSave={(data) => {
            console.log('Saving issue:', data);
            setShowIssueModal(false);
            setSelectedItem(null);
            loadData();
          }}
          onCreateRFI={(issueData) => {
            console.log('Creating RFI from issue:', issueData);
            onNavigate('rdi');
          }}
        />
      )}
    </div>
  );
}

// Modal: Habilitante/Documento
function EnablerModal({ enabler, onClose, onSave }: any) {
  const [status, setStatus] = useState(enabler.status);
  const [comments, setComments] = useState('');
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{enabler.name}</h2>
              <Badge variant={enabler.status === 'Aprobado' ? 'success' : enabler.status === 'En revisión' ? 'warning' : enabler.status === 'Observado' ? 'error' : 'neutral'}>
                {enabler.status}
              </Badge>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <XCircle className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Metadata */}
          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Fecha límite:</span>
                <p className="font-medium text-gray-900">{new Date(enabler.dueDate).toLocaleDateString()}</p>
              </div>
              <div>
                <span className="text-gray-600">Estado actual:</span>
                <p className="font-medium text-gray-900">{enabler.status}</p>
              </div>
            </div>
          </div>

          {/* Upload file */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subir documento
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">
                Arrastra el archivo aquí o haz clic para seleccionar
              </p>
              <p className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX hasta 50MB</p>
            </div>
          </div>

          {/* Estado */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Actualizar estado
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Pendiente">Pendiente</option>
              <option value="Recibido">Recibido</option>
              <option value="En revisión">En revisión</option>
              <option value="Observado">Observado</option>
              <option value="Aprobado">Aprobado</option>
            </select>
          </div>

          {/* Comments */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Comentarios / Observaciones
            </label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              placeholder="Agregar comentarios..."
            />
          </div>

          {/* Historial */}
          {enabler.history && enabler.history.length > 0 && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900 mb-3">Historial de cambios</h4>
              <div className="space-y-2 text-xs">
                {enabler.history.map((entry: any, idx: number) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Clock className="w-3 h-3 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-gray-700">{entry.action}</p>
                      <p className="text-gray-500">{entry.user} - {entry.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="secondary" onClick={onClose} className="flex-1">
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={() => onSave({ ...enabler, status, comments })}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              Guardar
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

// Modal: Interferencia/Hallazgo
function IssueModal({ issue, projectId, onClose, onSave, onCreateRFI }: any) {
  const [formData, setFormData] = useState({
    title: issue?.title || '',
    description: issue?.description || '',
    discipline: issue?.discipline || 'ARQ',
    severity: issue?.severity || 'Media',
    responsible: issue?.responsible || '',
    assignedTo: issue?.assignedTo || '',
    dueDate: issue?.dueDate || '',
    relatedDrawings: issue?.relatedDrawings || [],
  });

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                {issue ? `Editar Hallazgo ${issue.code}` : 'Nuevo Hallazgo'}
              </h2>
              <p className="text-sm text-gray-500">
                Interferencia o coordinación entre especialidades
              </p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <XCircle className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título del hallazgo
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: Interferencia entre viga y ducto de ventilación"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción detallada
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Describe la interferencia o el hallazgo..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Disciplina
                </label>
                <select
                  value={formData.discipline}
                  onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="ARQ">Arquitectura</option>
                  <option value="EST">Estructura</option>
                  <option value="MEP">MEP</option>
                  <option value="ESP">Especialidades</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Severidad
                </label>
                <select
                  value={formData.severity}
                  onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Baja">Baja</option>
                  <option value="Media">Media</option>
                  <option value="Alta">Alta</option>
                  <option value="Crítica">Crítica</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Responsable (proyectista/arquitecto)
                </label>
                <input
                  type="text"
                  value={formData.responsible}
                  onChange={(e) => setFormData({ ...formData, responsible: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nombre del responsable"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha compromiso
                </label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Planos relacionados
              </label>
              <input
                type="text"
                placeholder="Ej: E-02, M-03 (separados por comas)"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Adjuntar imágenes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adjuntar imágenes
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Arrastra imágenes aquí o haz clic para seleccionar
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
            <Button variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={() => onSave(formData)}
              className="flex-1"
            >
              {issue ? 'Guardar cambios' : 'Crear hallazgo'}
            </Button>
            {issue && (
              <Button
                variant="secondary"
                icon={<Send className="w-4 h-4" />}
                onClick={() => onCreateRFI(issue)}
              >
                Crear RFI
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
