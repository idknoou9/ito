import { useState, useEffect } from 'react';
import {
  FileText,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  MoreVertical,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Upload,
  X,
  Calendar
} from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { api } from '../utils/api';

interface DocumentCenterProps {
  projectId?: string;
}

type ViewFilter = 'vigentes' | 'pendientes' | 'observados' | 'historial' | 'todos';

export function DocumentCenter({ projectId }: DocumentCenterProps) {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState<ViewFilter>('vigentes');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    discipline: '',
    stage: '',
    status: ''
  });

  useEffect(() => {
    if (projectId) {
      loadDocuments();
    }
  }, [projectId]);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      const response = await api.documents.list(projectId!);
      if (response.success) {
        setDocuments(response.data);
      }
    } catch (error) {
      console.error('Error loading documents:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filtrar documentos según vista activa
  const getFilteredDocuments = () => {
    let filtered = documents;

    // Filtro por vista
    switch (activeView) {
      case 'vigentes':
        filtered = filtered.filter(d => d.isActive && d.status === 'Vigente');
        break;
      case 'pendientes':
        filtered = filtered.filter(d => d.status === 'En revisión' || d.status === 'Borrador');
        break;
      case 'observados':
        filtered = filtered.filter(d => d.status === 'Observado');
        break;
      case 'historial':
        filtered = filtered.filter(d => !d.isActive || d.status === 'Reemplazado');
        break;
      // 'todos' no filtra
    }

    // Filtros adicionales
    if (filters.type) {
      filtered = filtered.filter(d => d.type === filters.type);
    }
    if (filters.discipline) {
      filtered = filtered.filter(d => d.discipline === filters.discipline);
    }
    if (filters.stage) {
      filtered = filtered.filter(d => d.stage === filters.stage);
    }
    if (filters.status) {
      filtered = filtered.filter(d => d.status === filters.status);
    }

    // Búsqueda por texto
    if (searchTerm) {
      filtered = filtered.filter(d =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.code.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredDocuments = getFilteredDocuments();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Vigente':
      case 'Aprobado':
        return 'success';
      case 'En revisión':
      case 'Borrador':
        return 'warning';
      case 'Observado':
        return 'error';
      case 'Reemplazado':
        return 'neutral';
      default:
        return 'neutral';
    }
  };

  const getDisciplineColor = (discipline: string) => {
    switch (discipline) {
      case 'ARQ': return 'bg-blue-100 text-blue-700';
      case 'EST': return 'bg-red-100 text-red-700';
      case 'MEP': return 'bg-green-100 text-green-700';
      case 'ADM': return 'bg-purple-100 text-purple-700';
      case 'CALIDAD': return 'bg-orange-100 text-orange-700';
      case 'FIN': return 'bg-yellow-100 text-yellow-700';
      case 'LEGAL': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Cargando documentos...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Centro Documental</h1>
          <p className="text-sm text-gray-500 mt-1">
            Gestión de documentos con metadata obligatoria y versionado automático
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowUploadModal(true)}
        >
          Subir documento
        </Button>
      </div>

      {/* Vista Tabs - Regla "Cero Desorden" */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6 overflow-x-auto">
          {[
            { id: 'vigentes' as ViewFilter, label: 'Vigentes', count: documents.filter(d => d.isActive && d.status === 'Vigente').length },
            { id: 'pendientes' as ViewFilter, label: 'Pendientes de revisión', count: documents.filter(d => d.status === 'En revisión' || d.status === 'Borrador').length },
            { id: 'observados' as ViewFilter, label: 'Observados', count: documents.filter(d => d.status === 'Observado').length },
            { id: 'historial' as ViewFilter, label: 'Historial', count: documents.filter(d => !d.isActive || d.status === 'Reemplazado').length },
            { id: 'todos' as ViewFilter, label: 'Todos', count: documents.length },
          ].map((view) => (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap flex items-center gap-2 ${
                activeView === view.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {view.label}
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeView === view.id
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {view.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Búsqueda */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nombre o código..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filtros tipo chips */}
        <div className="flex gap-2 flex-wrap">
          <select
            value={filters.discipline}
            onChange={(e) => setFilters({ ...filters, discipline: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todas las disciplinas</option>
            <option value="ARQ">Arquitectura</option>
            <option value="EST">Estructura</option>
            <option value="MEP">MEP</option>
            <option value="ADM">Administración</option>
            <option value="CALIDAD">Calidad</option>
            <option value="FIN">Finanzas</option>
            <option value="LEGAL">Legal</option>
          </select>

          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos los estados</option>
            <option value="Borrador">Borrador</option>
            <option value="En revisión">En revisión</option>
            <option value="Observado">Observado</option>
            <option value="Aprobado">Aprobado</option>
            <option value="Vigente">Vigente</option>
            <option value="Reemplazado">Reemplazado</option>
          </select>

          {(filters.discipline || filters.status) && (
            <button
              onClick={() => setFilters({ type: '', discipline: '', stage: '', status: '' })}
              className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Lista de documentos */}
      {filteredDocuments.length > 0 ? (
        <div className="space-y-3">
          {filteredDocuments.map((doc) => (
            <Card key={doc.id} className="p-4 hover:shadow-md transition-all">
              <div className="flex items-start gap-4">
                {/* Icono */}
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>

                {/* Contenido principal */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-mono text-gray-500">{doc.code}</span>
                        {doc.isActive && doc.status === 'Vigente' && (
                          <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                            Vigente
                          </span>
                        )}
                        <Badge variant={getStatusColor(doc.status)} size="sm">
                          {doc.status}
                        </Badge>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getDisciplineColor(doc.discipline)}`}>
                          {doc.discipline}
                        </span>
                      </div>
                      <h3 className="font-medium text-gray-900 mb-1">{doc.name}</h3>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center gap-4 flex-wrap text-xs text-gray-600">
                    <div className="flex items-center gap-1">
                      <span>Tipo:</span>
                      <span className="font-medium text-gray-900">{doc.type}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>Etapa:</span>
                      <span className="font-medium text-gray-900">{doc.stage}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>Versión:</span>
                      <span className="font-medium text-gray-900">v{doc.version}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(doc.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>Por:</span>
                      <span className="font-medium text-gray-900">{doc.createdBy}</span>
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button variant="ghost" size="sm" icon={<Eye className="w-4 h-4" />}>
                    Ver
                  </Button>
                  <Button variant="ghost" size="sm" icon={<Download className="w-4 h-4" />}>
                    Descargar
                  </Button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <MoreVertical className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm || filters.discipline || filters.status
              ? 'No se encontraron documentos'
              : activeView === 'vigentes'
              ? 'No hay documentos vigentes'
              : activeView === 'pendientes'
              ? 'No hay documentos pendientes de revisión'
              : activeView === 'observados'
              ? 'No hay documentos observados'
              : 'No hay documentos en el historial'}
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            {searchTerm || filters.discipline || filters.status
              ? 'Intenta con otros criterios de búsqueda'
              : 'Sube tu primer documento con metadata obligatoria'}
          </p>
          {!searchTerm && !filters.discipline && !filters.status && (
            <Button
              variant="primary"
              size="sm"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => setShowUploadModal(true)}
            >
              Subir documento
            </Button>
          )}
        </Card>
      )}

      {/* Modal de subir documento */}
      {showUploadModal && (
        <UploadDocumentModalFull
          projectId={projectId!}
          onClose={() => setShowUploadModal(false)}
          onSuccess={() => {
            setShowUploadModal(false);
            loadDocuments();
          }}
        />
      )}
    </div>
  );
}

// Modal completo de subida con metadata obligatoria
function UploadDocumentModalFull({ projectId, onClose, onSuccess }: any) {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    discipline: 'ARQ',
    stage: '',
    date: new Date().toISOString().split('T')[0],
    issuer: '',
    status: 'Borrador',
    fileUrl: '',
    fileType: '',
    fileSize: 0,
  });
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setUploading(true);
      const response = await api.documents.create(projectId, formData);
      
      if (response.success) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error uploading document:', error);
      alert('Error al subir documento');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Subir documento</h2>
              <p className="text-sm text-gray-500 mt-1">
                Completa la metadata obligatoria para mantener el orden
              </p>
            </div>
            <button type="button" onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Archivo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Archivo <span className="text-red-500">*</span>
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Arrastra el archivo aquí o haz clic para seleccionar
                </p>
                <p className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX, XLS, XLSX hasta 50MB</p>
              </div>
            </div>

            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del documento <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: Plano de arquitectura piso 1"
              />
            </div>

            {/* Tipo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de documento <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: Plano, Especificación, Contrato, Informe"
              />
            </div>

            {/* Disciplina y Etapa */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Disciplina <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={formData.discipline}
                  onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="ARQ">Arquitectura</option>
                  <option value="EST">Estructura</option>
                  <option value="MEP">MEP</option>
                  <option value="ADM">Administración</option>
                  <option value="CALIDAD">Calidad</option>
                  <option value="FIN">Finanzas</option>
                  <option value="LEGAL">Legal</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Etapa <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.stage}
                  onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej: Anteproyecto, Obra Gruesa"
                />
              </div>
            </div>

            {/* Fecha y Emisor */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha del documento <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Emisor / Responsable <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.issuer}
                  onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nombre del emisor"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={uploading}
              className="flex-1"
            >
              {uploading ? 'Subiendo...' : 'Subir documento'}
            </Button>
          </div>

          <p className="mt-3 text-xs text-gray-500 text-center">
            Los campos marcados con <span className="text-red-500">*</span> son obligatorios
          </p>
        </form>
      </Card>
    </div>
  );
}
