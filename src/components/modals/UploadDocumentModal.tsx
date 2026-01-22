import { X, Upload, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/Button';

interface UploadDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UploadDocumentModal({ isOpen, onClose }: UploadDocumentModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    discipline: '',
    stage: '',
    date: '',
    issuer: '',
    status: '',
    location: '',
    permissions: '',
    tags: [] as string[],
    file: null as File | null
  });

  const [errors, setErrors] = useState<string[]>([]);

  const documentTypes = [
    { category: 'Antecedentes', items: ['Contrato y anexos', 'Bases y especificaciones técnicas', 'Permisos de edificación', 'Pólizas/seguros', 'Itemizado oficial', 'Actas de reunión'] },
    { category: 'Planificación', items: ['Programación (Gantt)', 'Reportes de avance', 'Curva S / control'] },
    { category: 'Planos', items: ['Planos arquitectura', 'Planos estructura', 'Planos MEP/especialidades', 'Detalles/memorias/planillas'] },
    { category: 'Calidad', items: ['Protocolos', 'Checklists', 'Ensayos de laboratorio', 'Certificados de materiales', 'Estadísticas hormigón'] },
    { category: 'Contractual', items: ['Cambios/Aumentos de obra', 'Aumentos de plazo', 'Cotizaciones/aprobaciones'] },
    { category: 'Finanzas', items: ['Estados de pago', 'Valorizaciones', 'Retenciones'] },
    { category: 'Cierre', items: ['As-built', 'Certificados recepción', 'Expediente recepción final'] },
    { category: 'Informes', items: ['Informe semanal', 'Informe mensual', 'Informe fotográfico', 'Informe de calidad', 'Informe final'] }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: string[] = [];
    if (!formData.type) newErrors.push('Tipo de documento es obligatorio');
    if (!formData.discipline) newErrors.push('Disciplina es obligatoria');
    if (!formData.stage) newErrors.push('Etapa es obligatoria');
    if (!formData.date) newErrors.push('Fecha del documento es obligatoria');
    if (!formData.issuer) newErrors.push('Emisor/Responsable es obligatorio');
    if (!formData.status) newErrors.push('Estado es obligatorio');
    if (!formData.file) newErrors.push('Debe seleccionar un archivo');

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    // Aquí iría la lógica de subida
    console.log('Subiendo documento:', formData);
    onClose();
  };

  const toggleTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag) 
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-200">
          <div>
            <h2 className="text-lg md:text-xl font-semibold text-gray-900">Subir documento</h2>
            <p className="text-xs md:text-sm text-gray-500 mt-1">
              Completa todos los campos obligatorios para mantener el orden
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {/* Reglas visibles */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 md:p-4 mb-6">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="font-medium mb-1">Reglas importantes:</p>
                <ul className="space-y-0.5 text-xs">
                  <li>• No se permite guardar sin Tipo/Disciplina/Etapa/Fecha/Estado</li>
                  <li>• Nueva versión crea v2/v3... Nunca sobrescribe</li>
                  <li>• Si marcas "Vigente", la versión anterior pasa a "Reemplazado"</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Errores */}
          {errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 md:p-4 mb-6">
              <p className="text-sm font-medium text-red-900 mb-2">Campos obligatorios faltantes:</p>
              <ul className="space-y-1">
                {errors.map((error, idx) => (
                  <li key={idx} className="text-xs text-red-700">• {error}</li>
                ))}
              </ul>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            {/* Archivo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Archivo <span className="text-red-500">*</span>
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 md:p-6 text-center hover:border-blue-500 transition-colors">
                <Upload className="w-8 h-8 md:w-12 md:h-12 text-gray-400 mx-auto mb-2 md:mb-3" />
                <input
                  type="file"
                  onChange={(e) => setFormData({ ...formData, file: e.target.files?.[0] || null })}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <span className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                    {formData.file ? formData.file.name : 'Haz clic para seleccionar un archivo'}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">PDF, DOCX, XLSX, DWG (máx. 50MB)</p>
                </label>
              </div>
            </div>

            {/* Tipo de documento */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de documento <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Seleccionar tipo...</option>
                {documentTypes.map((category) => (
                  <optgroup key={category.category} label={category.category}>
                    {category.items.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Disciplina */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Disciplina <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.discipline}
                onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Seleccionar disciplina...</option>
                <option value="ARQ">Arquitectura (ARQ)</option>
                <option value="EST">Estructura (EST)</option>
                <option value="MEP">MEP/Especialidades (MEP)</option>
                <option value="ADM">Administración (ADM)</option>
                <option value="CALIDAD">Calidad (CALIDAD)</option>
                <option value="FIN">Finanzas (FIN)</option>
                <option value="LEGAL">Legal (LEGAL)</option>
              </select>
            </div>

            {/* Etapa */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Etapa <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.stage}
                onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Seleccionar etapa...</option>
                <option value="Excavación">Excavación</option>
                <option value="Fundaciones">Fundaciones</option>
                <option value="Obra Gruesa">Obra Gruesa</option>
                <option value="Terminaciones">Terminaciones</option>
                <option value="Instalaciones">Instalaciones</option>
                <option value="Recepción">Recepción</option>
              </select>
            </div>

            {/* Fecha y Emisor */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha del documento <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Emisor/Responsable <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.issuer}
                  onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                  placeholder="Ej: Constructora ABC"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Estado */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado inicial <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Seleccionar estado...</option>
                <option value="Borrador">Borrador</option>
                <option value="En revisión">En revisión</option>
                <option value="Aprobado">Aprobado</option>
                <option value="Vigente">Vigente</option>
              </select>
            </div>

            {/* Ubicación (opcional) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ubicación <span className="text-gray-400 text-xs">(opcional)</span>
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Ej: Torre A / Piso 8 / Sector Norte"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Permisos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Permisos de visualización
              </label>
              <select
                value={formData.permissions}
                onChange={(e) => setFormData({ ...formData, permissions: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Todos los usuarios</option>
                <option value="internal">Solo usuarios internos (ITO)</option>
                <option value="technical">Solo técnicos (ITO + Contratista)</option>
                <option value="restricted">Restringido (ITO + Mandante)</option>
              </select>
            </div>

            {/* Tags opcionales */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags/Etiquetas <span className="text-gray-400 text-xs">(opcional)</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {['VANOS', 'NIDOS', 'BSA', 'URGENTE', 'REVISIÓN'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                      formData.tags.includes(tag)
                        ? 'bg-orange-100 text-orange-700 border-2 border-orange-300'
                        : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:border-gray-300'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-4 md:p-6 border-t border-gray-200 bg-gray-50">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Subir documento
          </Button>
        </div>
      </div>
    </div>
  );
}