import { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Edit, 
  Copy,
  CheckSquare,
  FileBarChart,
  Settings
} from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

export function Templates() {
  const [activeTab, setActiveTab] = useState<'stages' | 'documents' | 'protocols' | 'reports'>('stages');

  const stageTemplates = [
    { id: '1', name: 'Excavación y movimiento de tierras', order: 1, active: true },
    { id: '2', name: 'Fundaciones', order: 2, active: true },
    { id: '3', name: 'Obra gruesa', order: 3, active: true },
    { id: '4', name: 'Instalaciones', order: 4, active: true },
    { id: '5', name: 'Terminaciones', order: 5, active: true },
    { id: '6', name: 'Recepción y cierre', order: 6, active: true }
  ];

  const documentTypes = [
    { id: '1', category: 'Antecedentes', name: 'Contrato y anexos', mandatory: true },
    { id: '2', category: 'Antecedentes', name: 'Bases y especificaciones técnicas', mandatory: true },
    { id: '3', category: 'Antecedentes', name: 'Permisos de edificación', mandatory: true },
    { id: '4', category: 'Planos', name: 'Planos arquitectura', mandatory: true },
    { id: '5', category: 'Planos', name: 'Planos estructura', mandatory: true },
    { id: '6', category: 'Planos', name: 'Planos MEP/especialidades', mandatory: true },
    { id: '7', category: 'Calidad', name: 'Protocolos de calidad', mandatory: true },
    { id: '8', category: 'Calidad', name: 'Ensayos de laboratorio', mandatory: true },
    { id: '9', category: 'Contractual', name: 'Estados de pago', mandatory: true },
    { id: '10', category: 'Contractual', name: 'Cambios/aumentos de obra', mandatory: true }
  ];

  const protocolTemplates = [
    { id: '1', name: 'Hormigonado de elementos', fields: 12, active: true },
    { id: '2', name: 'Compactación de terreno', fields: 8, active: true },
    { id: '3', name: 'Prueba hidráulica', fields: 10, active: true },
    { id: '4', name: 'Inspección soldaduras', fields: 15, active: true },
    { id: '5', name: 'Control topográfico', fields: 9, active: true }
  ];

  const reportTemplates = [
    { id: '1', name: 'Informe semanal', sections: ['Resumen ejecutivo', 'Avance', 'Observaciones', 'RDI', 'Fotos'], active: true },
    { id: '2', name: 'Informe mensual', sections: ['Resumen', 'Estadísticas', 'EEPP', 'Programación', 'Anexos'], active: true },
    { id: '3', name: 'Informe fotográfico', sections: ['Portada', 'Galería por etapa', 'Observaciones con foto'], active: true },
    { id: '4', name: 'Informe de calidad', sections: ['Protocolos', 'Ensayos', 'No conformidades', 'Estadísticas'], active: true },
    { id: '5', name: 'Informe final', sections: ['Resumen ejecutivo', 'Hitos', 'Calidad', 'As-built', 'Conclusiones'], active: true }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Plantillas y estándares</h1>
        <p className="text-sm text-gray-500 mt-1">Configuración de plantillas para estandarizar procesos</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          <button
            onClick={() => setActiveTab('stages')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'stages'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Etapas del proyecto
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'documents'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Tipos de documento
          </button>
          <button
            onClick={() => setActiveTab('protocols')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'protocols'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Protocolos/Checklists
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'reports'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Plantillas de informes
          </button>
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'stages' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">Define las etapas estándar que tendrán todos los proyectos</p>
            <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />}>
              Agregar etapa
            </Button>
          </div>

          <Card className="overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Orden</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {stageTemplates.map((stage) => (
                  <tr key={stage.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{stage.order}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{stage.name}</td>
                    <td className="px-6 py-4">
                      <Badge variant={stage.active ? 'success' : 'neutral'} size="sm">
                        {stage.active ? 'Activa' : 'Inactiva'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" icon={<Edit className="w-4 h-4" />}>
                        Editar
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      )}

      {activeTab === 'documents' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">Catálogo de tipos de documento (máximo 10 personalizados)</p>
            <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />}>
              Agregar tipo
            </Button>
          </div>

          <div className="space-y-4">
            {['Antecedentes', 'Planos', 'Calidad', 'Contractual'].map((category) => (
              <Card key={category} className="p-4">
                <h3 className="font-semibold text-gray-900 mb-3">{category}</h3>
                <div className="space-y-2">
                  {documentTypes.filter(d => d.category === category).map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">{doc.name}</span>
                        {doc.mandatory && (
                          <Badge variant="neutral" size="sm">Obligatorio</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" icon={<Edit className="w-4 h-4" />}>
                          Editar
                        </Button>
                        <Button variant="ghost" size="sm" icon={<Copy className="w-4 h-4" />}>
                          Duplicar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'protocols' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">Plantillas de protocolos y checklists de calidad</p>
            <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />}>
              Nueva plantilla
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {protocolTemplates.map((template) => (
              <Card key={template.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckSquare className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{template.name}</h3>
                      <p className="text-sm text-gray-500">{template.fields} campos configurados</p>
                    </div>
                  </div>
                  <Badge variant={template.active ? 'success' : 'neutral'} size="sm">
                    {template.active ? 'Activa' : 'Inactiva'}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" icon={<Edit className="w-4 h-4" />}>
                    Editar campos
                  </Button>
                  <Button variant="ghost" size="sm" icon={<Copy className="w-4 h-4" />}>
                    Duplicar
                  </Button>
                  <Button variant="ghost" size="sm" icon={<Settings className="w-4 h-4" />}>
                    Flujo
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">Plantillas de informes personalizables</p>
            <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />}>
              Nueva plantilla
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {reportTemplates.map((template) => (
              <Card key={template.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileBarChart className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{template.name}</h3>
                        <Badge variant={template.active ? 'success' : 'neutral'} size="sm">
                          {template.active ? 'Activa' : 'Inactiva'}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {template.sections.map((section, idx) => (
                          <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                            {section}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <Button variant="ghost" size="sm" icon={<Edit className="w-4 h-4" />}>
                      Editar
                    </Button>
                    <Button variant="ghost" size="sm" icon={<Copy className="w-4 h-4" />}>
                      Duplicar
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
