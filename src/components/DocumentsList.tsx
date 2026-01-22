import { useState } from 'react';
import { Plus, Search, FolderOpen, FileText, Download, Share2, Eye } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockDocuments } from '../data/mockData';
import { UploadDocumentModal } from './modals/UploadDocumentModal';
import { ViewDocumentModal } from './modals/ViewDocumentModal';
import { SignDocumentModal } from './modals/SignDocumentModal';

interface DocumentsListProps {
  projectId: string | null;
}

export function DocumentsList({ projectId }: DocumentsListProps) {
  const [categoryFilter, setCategoryFilter] = useState('Todos');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showSignModal, setShowSignModal] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  
  const documents = projectId 
    ? mockDocuments.filter(d => d.projectId === projectId)
    : mockDocuments;

  const filteredDocuments = documents.filter(doc => {
    return categoryFilter === 'Todos' || doc.category === categoryFilter;
  });

  const categories = ['Todos', 'Contrato', 'Planos', 'Programación', 'Protocolos', 'Estados de Pago', 'Informes', 'Otros'];

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Aprobado': return 'success';
      case 'En revisión': return 'warning';
      case 'Observado': return 'danger';
      case 'Vigente': return 'info';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Documentos</h1>
          <p className="text-sm text-gray-500 mt-1">{filteredDocuments.length} documentos</p>
        </div>
        <Button 
          variant="primary" 
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowUploadModal(true)}
        >
          Subir documento
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar documentos..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  categoryFilter === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Documents List */}
      <div className="space-y-3">
        {filteredDocuments.map((doc) => (
          <Card key={doc.id} className="p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-medium text-gray-900 truncate">{doc.name}</h3>
                    <Badge variant={getStatusVariant(doc.status)} size="sm">{doc.status}</Badge>
                    {doc.requiresSignature && (
                      <Badge variant={doc.signed ? 'success' : 'warning'} size="sm">
                        {doc.signed ? 'Firmado' : 'Pendiente firma'}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <FolderOpen className="w-4 h-4" />
                      {doc.category}
                    </span>
                    <span>•</span>
                    <span>{doc.version}</span>
                    <span>•</span>
                    <span>{doc.size}</span>
                    <span>•</span>
                    <span>{doc.uploadDate}</span>
                    <span>•</span>
                    <span className="text-gray-600">por {doc.uploadedBy}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-gray-500">Compartido con:</span>
                    {doc.sharedWith.map((role, i) => (
                      <span key={i} className="text-xs bg-gray-100 px-2 py-0.5 rounded">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  icon={<Eye className="w-4 h-4" />}
                  onClick={() => {
                    setSelectedDocument(doc);
                    setShowViewModal(true);
                  }}
                >
                  Ver
                </Button>
                <Button variant="ghost" size="sm" icon={<Download className="w-4 h-4" />}>
                  Descargar
                </Button>
                <Button variant="ghost" size="sm" icon={<Share2 className="w-4 h-4" />}>
                  Compartir
                </Button>
                {doc.requiresSignature && !doc.signed && (
                  <Button 
                    variant="primary" 
                    size="sm"
                    onClick={() => {
                      setSelectedDocument(doc);
                      setShowSignModal(true);
                    }}
                  >
                    Firmar
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Nomenclature Tip */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 mb-1">Nomenclatura sugerida</h3>
            <p className="text-sm text-gray-700">
              Utiliza formato de fecha AAAAMMDD al inicio del nombre para mejor organización.
              Ejemplo: <span className="font-mono bg-white px-1 rounded">20260113_Plano_Arquitectura_v2.pdf</span>
            </p>
          </div>
        </div>
      </Card>

      {/* Modals */}
      <UploadDocumentModal 
        isOpen={showUploadModal} 
        onClose={() => setShowUploadModal(false)}
        projectId={projectId || undefined}
      />
      <ViewDocumentModal 
        isOpen={showViewModal} 
        onClose={() => setShowViewModal(false)}
        document={selectedDocument}
      />
      <SignDocumentModal 
        isOpen={showSignModal} 
        onClose={() => setShowSignModal(false)}
        document={selectedDocument}
      />
    </div>
  );
}