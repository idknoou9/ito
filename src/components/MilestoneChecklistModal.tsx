import { useState } from 'react';
import {
  XCircle,
  Upload,
  FileText,
  Image as ImageIcon,
  CheckCircle,
  AlertCircle,
  Clock,
  Send,
  Eye,
  Trash2,
  Camera
} from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

interface MilestoneChecklistModalProps {
  item: any;
  projectId: string;
  onClose: () => void;
  onSave: (data: any) => void;
  onCreateObservation?: (data: any) => void;
}

export function MilestoneChecklistModal({
  item,
  projectId,
  onClose,
  onSave,
  onCreateObservation
}: MilestoneChecklistModalProps) {
  const [status, setStatus] = useState(item.status);
  const [comments, setComments] = useState(item.comments || '');
  const [photos, setPhotos] = useState<string[]>(item.photos || []);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [showSignatureRequest, setShowSignatureRequest] = useState(false);

  const isDocumentales = item.category === 'Documentales';
  const isTerrenoOrSeguridad = item.category === 'Terreno' || item.category === 'Seguridad';

  const handleStatusChange = (newStatus: string) => {
    setStatus(newStatus);
    
    // Si el estado es "No conforme", mostrar opción para crear observación/NC
    if (newStatus === 'No conforme' && onCreateObservation) {
      // Auto-sugerir crear NC
    }
  };

  const handleSave = () => {
    const updatedItem = {
      ...item,
      status,
      comments,
      photos,
      completedAt: status === 'Aprobado' || status === 'Conforme' ? new Date().toISOString() : item.completedAt,
      completedBy: status === 'Aprobado' || status === 'Conforme' ? 'Usuario Actual' : item.completedBy
    };
    
    onSave(updatedItem);
  };

  const handleCreateNC = () => {
    if (onCreateObservation) {
      const ncData = {
        type: 'No Conformidad',
        title: `NC desde Inicio de Obras: ${item.name}`,
        description: comments,
        severity: item.isCritical ? 'Alta' : 'Media',
        location: 'Terreno',
        photos: photos,
        status: 'Abierta',
        linkedTo: {
          milestoneId: item.milestoneId,
          checklistItemId: item.id
        }
      };
      onCreateObservation(ncData);
    }
  };

  const getStatusColor = (st: string) => {
    switch (st) {
      case 'Aprobado':
      case 'Conforme':
        return 'text-green-600 bg-green-100';
      case 'Observado':
      case 'No conforme':
        return 'text-red-600 bg-red-100';
      case 'En revisión':
      case 'Recibido':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <Card className="max-w-3xl w-full my-8">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-semibold text-gray-900">{item.name}</h2>
                {item.isCritical && (
                  <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                    Crítico
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Badge 
                  variant={
                    status === 'Aprobado' || status === 'Conforme' ? 'success' :
                    status === 'Observado' || status === 'No conforme' ? 'error' :
                    status === 'En revisión' || status === 'Recibido' ? 'warning' :
                    'neutral'
                  }
                >
                  {status}
                </Badge>
                <span className="text-sm text-gray-500">• Categoría: {item.category}</span>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <XCircle className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="space-y-6">
            {/* HABILITANTES DOCUMENTALES */}
            {isDocumentales && (
              <>
                {/* Upload documento */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subir documento <span className="text-red-500">*</span>
                  </label>
                  <div 
                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer"
                    onClick={() => {
                      // Simular upload
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = '.pdf,.doc,.docx';
                      input.onchange = (e: any) => {
                        const file = e.target.files[0];
                        if (file) {
                          setUploadedFile(file);
                        }
                      };
                      input.click();
                    }}
                  >
                    <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 mb-1">
                      {uploadedFile ? uploadedFile.name : 'Arrastra el archivo aquí o haz clic para seleccionar'}
                    </p>
                    <p className="text-xs text-gray-500">
                      PDF, DOC, DOCX hasta 50MB
                    </p>
                  </div>
                  {uploadedFile && (
                    <div className="mt-2 flex items-center gap-2 text-sm text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span>Archivo cargado: {uploadedFile.name}</span>
                      <button 
                        onClick={() => setUploadedFile(null)}
                        className="ml-auto p-1 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Metadata del documento */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tipo de documento
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      defaultValue={item.name}
                      disabled
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha del documento
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      defaultValue={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>

                {/* Estado */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estado del documento <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {['Pendiente', 'Recibido', 'En revisión', 'Observado', 'Aprobado'].map((st) => (
                      <button
                        key={st}
                        onClick={() => handleStatusChange(st)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          status === st
                            ? getStatusColor(st)
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* TERRENO / SEGURIDAD */}
            {isTerrenoOrSeguridad && (
              <>
                {/* Fotos obligatorias */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Evidencia fotográfica {item.photoRequired && <span className="text-red-500">*</span>}
                  </label>
                  <div 
                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer"
                    onClick={() => {
                      // Simular upload de fotos
                      const newPhoto = `https://placehold.co/400x300/e2e8f0/1e293b?text=Foto+${photos.length + 1}`;
                      setPhotos([...photos, newPhoto]);
                    }}
                  >
                    <Camera className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 mb-1">
                      Haz clic para tomar foto o subir desde galería
                    </p>
                    <p className="text-xs text-gray-500">
                      JPG, PNG hasta 10MB cada una
                    </p>
                  </div>

                  {/* Preview fotos */}
                  {photos.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {photos.map((photo, idx) => (
                        <div key={idx} className="relative group">
                          <img 
                            src={photo} 
                            alt={`Foto ${idx + 1}`}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                          <button
                            onClick={() => setPhotos(photos.filter((_, i) => i !== idx))}
                            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Estado */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estado de verificación <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Conforme', 'Observado', 'No conforme'].map((st) => (
                      <button
                        key={st}
                        onClick={() => handleStatusChange(st)}
                        className={`px-4 py-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                          status === st
                            ? getStatusColor(st)
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {st === 'Conforme' && <CheckCircle className="w-4 h-4" />}
                        {st === 'Observado' && <Clock className="w-4 h-4" />}
                        {st === 'No conforme' && <XCircle className="w-4 h-4" />}
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Alerta si es No conforme */}
                {status === 'No conforme' && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-medium text-red-900 mb-1">
                          No Conformidad detectada
                        </h4>
                        <p className="text-sm text-red-700 mb-3">
                          Se recomienda generar una Observación/NC automática para hacer seguimiento formal.
                        </p>
                        <Button
                          variant="error"
                          size="sm"
                          icon={<AlertCircle className="w-4 h-4" />}
                          onClick={handleCreateNC}
                        >
                          Generar Observación/NC
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Comentarios (común para todos) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comentarios {(status === 'Observado' || status === 'No conforme') && <span className="text-red-500">*</span>}
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder={
                  status === 'Observado' || status === 'No conforme'
                    ? 'Describe la observación o no conformidad encontrada...'
                    : 'Agregar comentarios adicionales (opcional)...'
                }
              />
              {(status === 'Observado' || status === 'No conforme') && !comments && (
                <p className="mt-1 text-xs text-red-600">
                  Los comentarios son obligatorios cuando el estado es {status}
                </p>
              )}
            </div>

            {/* Solicitar firma (solo para terreno) */}
            {item.category === 'Terreno' && item.name.includes('entrega') && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-blue-900 mb-1">
                      Acta de Entrega de Terreno
                    </h4>
                    <p className="text-sm text-blue-700 mb-3">
                      Este documento requiere firma del mandante y contratista
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={<Send className="w-4 h-4" />}
                      onClick={() => setShowSignatureRequest(true)}
                    >
                      Solicitar firmas
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Historial de cambios */}
            {item.history && item.history.length > 0 && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Historial de cambios
                </h4>
                <div className="space-y-2">
                  {item.history.map((entry: any, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 text-xs">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                      <div>
                        <p className="text-gray-700">{entry.action}</p>
                        <p className="text-gray-500">
                          {entry.userName} • {new Date(entry.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200">
            <Button variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={handleSave}
              className="flex-1 bg-green-600 hover:bg-green-700"
              disabled={
                (item.photoRequired && photos.length === 0) ||
                ((status === 'Observado' || status === 'No conforme') && !comments)
              }
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Guardar y continuar
            </Button>
          </div>

          {/* Indicador de campos obligatorios */}
          <p className="mt-3 text-xs text-gray-500 text-center">
            Los campos marcados con <span className="text-red-500">*</span> son obligatorios
          </p>
        </div>
      </Card>

      {/* Modal: Solicitar firmas */}
      {showSignatureRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Solicitar firmas</h3>
                <button
                  onClick={() => setShowSignatureRequest(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <XCircle className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mandante
                  </label>
                  <input
                    type="email"
                    placeholder="correo@mandante.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contratista
                  </label>
                  <input
                    type="email"
                    placeholder="correo@contratista.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    variant="secondary"
                    onClick={() => setShowSignatureRequest(false)}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => {
                      alert('Solicitud de firmas enviada');
                      setShowSignatureRequest(false);
                    }}
                    className="flex-1"
                  >
                    Enviar solicitud
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
