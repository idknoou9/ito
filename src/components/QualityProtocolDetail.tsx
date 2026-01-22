import { CheckSquare, FileText, X, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

export function QualityProtocolDetail() {
  return (
    <div className="space-y-6">
      {/* Explicación del sistema */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Cómo funciona el sistema de Protocolos</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full text-xs">1</span>
              Plantillas (Modelos reutilizables)
            </h3>
            <div className="ml-8 space-y-2 text-sm text-gray-700">
              <p className="font-medium">Las plantillas son formularios predefinidos que se configuran una sola vez.</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>Ejemplo:</strong> "Protocolo de Hormigonado" con campos como: temperatura, slump, hora inicio/fin, etc.</li>
                <li>Cada plantilla tiene <strong>secciones</strong> (ej: Datos generales, Materiales, Control de calidad)</li>
                <li>Cada sección tiene <strong>ítems</strong> con respuestas Sí/No/NA + campo de comentarios + foto opcional</li>
                <li>Se configuran en "Plantillas y estándares" y quedan disponibles para todos los proyectos</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 bg-green-600 text-white rounded-full text-xs">2</span>
              Ejecuciones (Llenado en terreno)
            </h3>
            <div className="ml-8 space-y-2 text-sm text-gray-700">
              <p className="font-medium">Cuando vas a terreno, "ejecutas" una plantilla = la llenas con datos reales.</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Seleccionas la plantilla (ej: "Hormigonado de elementos")</li>
                <li>Completas datos: Partida = "Losa Piso 8", Ubicación = "Torre A / Piso 8"</li>
                <li>Respondes cada ítem: ✓ Sí / ✗ No / — N/A</li>
                <li>Adjuntas fotos de evidencia por ítem</li>
                <li>Al finalizar, el sistema asigna un código automático: <strong>PROT-045</strong></li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-purple-900 mb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 bg-purple-600 text-white rounded-full text-xs">3</span>
              Resultado y Estado
            </h3>
            <div className="ml-8 space-y-2 text-sm text-gray-700">
              <p className="font-medium">El protocolo puede tener 3 resultados según las respuestas:</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
                <div className="p-3 bg-green-100 border border-green-300 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-900">Aprobado</span>
                  </div>
                  <p className="text-xs text-green-700">Todos los ítems críticos = Sí</p>
                </div>
                <div className="p-3 bg-orange-100 border border-orange-300 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                    <span className="font-semibold text-orange-900">Observado</span>
                  </div>
                  <p className="text-xs text-orange-700">Algunos ítems = No pero no críticos</p>
                </div>
                <div className="p-3 bg-red-100 border border-red-300 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <XCircle className="w-5 h-5 text-red-600" />
                    <span className="font-semibold text-red-900">Rechazado</span>
                  </div>
                  <p className="text-xs text-red-700">Ítems críticos = No</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-indigo-900 mb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 bg-indigo-600 text-white rounded-full text-xs">4</span>
              Generación automática de PDF y Firmas
            </h3>
            <div className="ml-8 space-y-2 text-sm text-gray-700">
              <p className="font-medium">Al finalizar el protocolo:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>Se genera un PDF automático</strong> con todos los datos, fotos y firmas</li>
                <li>El PDF se guarda en el <strong>Centro Documental</strong> como:
                  <ul className="ml-6 mt-1 space-y-0.5 text-xs">
                    <li>• Tipo: "Protocolos"</li>
                    <li>• Disciplina: "CALIDAD"</li>
                    <li>• Etapa: la que corresponda (ej: "Obra Gruesa")</li>
                    <li>• Versión: v1 (si hay correcciones, se crea v2)</li>
                    <li>• Estado: pasa de "En revisión" → "Vigente" cuando se aprueba</li>
                  </ul>
                </li>
                <li>Se pueden <strong>solicitar firmas</strong> a:
                  <ul className="ml-6 mt-1 space-y-0.5 text-xs">
                    <li>• Inspector ITO (obligatorio)</li>
                    <li>• Contratista (obligatorio)</li>
                    <li>• Mandante/Cliente (opcional según protocolo)</li>
                  </ul>
                </li>
                <li>Mientras no esté firmado, el estado es <strong>"Pendiente"</strong></li>
                <li>Cuando todas las firmas están, estado = <strong>"Firmado"</strong> y queda cerrado</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 bg-gray-600 text-white rounded-full text-xs">5</span>
              Trazabilidad y Auditoría
            </h3>
            <div className="ml-8 space-y-2 text-sm text-gray-700">
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Cada protocolo queda con un <strong>timeline</strong> de todas las acciones</li>
                <li>Se registra: quién lo creó, cuándo, quién lo modificó, quién lo firmó, fecha/hora de cada acción</li>
                <li>Las evidencias (fotos) quedan adjuntas al protocolo para siempre</li>
                <li>Si hay una nueva versión (corrección), la anterior queda como "Reemplazado" pero visible</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-white border-2 border-blue-300 rounded-lg">
          <p className="text-sm font-semibold text-blue-900 mb-2">✅ Resumen del flujo completo:</p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-3 py-1 bg-blue-100 text-blue-900 rounded-full">1. Configurar plantilla</span>
            <span className="text-gray-400">→</span>
            <span className="px-3 py-1 bg-green-100 text-green-900 rounded-full">2. Ejecutar en terreno</span>
            <span className="text-gray-400">→</span>
            <span className="px-3 py-1 bg-purple-100 text-purple-900 rounded-full">3. Generar PDF automático</span>
            <span className="text-gray-400">→</span>
            <span className="px-3 py-1 bg-indigo-100 text-indigo-900 rounded-full">4. Solicitar firmas</span>
            <span className="text-gray-400">→</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-900 rounded-full">5. Archivar en Documentos</span>
          </div>
        </div>
      </Card>

      {/* Ejemplo visual */}
      <Card className="p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Ejemplo: Protocolo de Hormigonado - PROT-045</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Plantilla usada</p>
              <p className="text-sm text-gray-900">Hormigonado de elementos</p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Código asignado</p>
              <p className="text-sm font-mono font-bold text-blue-600">PROT-045</p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Partida</p>
              <p className="text-sm text-gray-900">Losa Piso 8 - Torre A</p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Ubicación</p>
              <p className="text-sm text-gray-900">Torre A / Piso 8</p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Fecha ejecución</p>
              <p className="text-sm text-gray-900">10/01/2026</p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Resultado</p>
              <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded">Aprobado</span>
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-xs font-medium text-gray-500 mb-2">Ítems revisados (ejemplo de 3 de 12)</p>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm text-gray-900">Temperatura del hormigón entre 15-25°C</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm text-gray-900">Slump test dentro de rango especificado</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm text-gray-900">Enfierradura verificada y aprobada</span>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-xs font-medium text-gray-500 mb-2">Estado de firmas</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">✓ Carlos Mendoza (ITO)</span>
              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">✓ Ana Silva (Mandante)</span>
              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">✓ Juan Pérez (Contratista)</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
