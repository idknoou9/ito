import { 
  ArrowRight, 
  CheckCircle, 
  FileText, 
  Calendar, 
  AlertCircle, 
  BarChart3, 
  Shield, 
  Clock,
  Users,
  Zap,
  Target,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { Button } from './ui/Button';

interface LandingPageProps {
  onNavigateToLogin: () => void;
}

export function LandingPage({ onNavigateToLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navbar */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">ITO</span>
              </div>
              <div>
                <span className="font-bold text-gray-900 text-lg">Plataforma ITO</span>
                <p className="text-xs text-gray-500">Inspección Técnica de Obras</p>
              </div>
            </div>
            <Button variant="primary" onClick={onNavigateToLogin}>
              Acceder a Intranet
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                Soluciones digitales para construcción
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión inteligente de
                <span className="text-blue-600"> inspección técnica</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Desarrollamos soluciones tecnológicas que automatizan y optimizan procesos 
                de inspección técnica de obras. Di adiós a Excel, Word y carpetas desorganizadas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="primary" 
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  onClick={onNavigateToLogin}
                >
                  Acceder a la plataforma
                </Button>
                <Button 
                  variant="secondary" 
                  size="lg"
                  onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Solicitar demo
                </Button>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                <Shield className="w-4 h-4 inline mr-1" />
                Plataforma segura con trazabilidad completa
              </p>
            </div>

            <div className="relative hidden lg:block">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-8 shadow-2xl">
                <div className="bg-white rounded-lg p-6 space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Protocolo aprobado</p>
                      <p className="text-xs text-gray-500">PROT-045 - Losa Piso 8</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                    <AlertCircle className="w-6 h-6 text-orange-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">3 observaciones pendientes</p>
                      <p className="text-xs text-gray-500">Requieren tu revisión</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <Calendar className="w-6 h-6 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Visita programada</p>
                      <p className="text-xs text-gray-500">Mañana 10:00 AM - Torre A</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Nosotros */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Quiénes somos?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos una empresa especializada en desarrollo de soluciones tecnológicas, 
              automatizaciones y optimización de procesos para la industria de la construcción.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Nuestra misión</h3>
              <p className="text-gray-600">
                Transformar la gestión de inspección técnica mediante tecnología intuitiva 
                que simplifica procesos complejos.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Nuestra solución</h3>
              <p className="text-gray-600">
                Plataforma web integral que centraliza documentos, planos, visitas, 
                observaciones, protocolos e informes en un solo lugar.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Nuestro enfoque</h3>
              <p className="text-gray-600">
                Trabajamos directamente con ITOs y mandantes para crear soluciones 
                a medida que realmente resuelven problemas reales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Características */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir nuestra plataforma?
            </h2>
            <p className="text-xl text-gray-600">
              Todo lo que necesitas para gestionar inspección técnica de obras
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Centro Documental</h3>
              <p className="text-gray-600 text-sm">
                Sin carpetas desorganizadas. Todo con metadata, versionado automático 
                y estados claros: Vigente, En revisión, Aprobado.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Protocolos Digitales</h3>
              <p className="text-gray-600 text-sm">
                Formularios ejecutables con evidencias fotográficas, generación 
                automática de PDF y sistema de firmas electrónicas.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Gestión de Visitas</h3>
              <p className="text-gray-600 text-sm">
                Registra visitas a terreno, genera actas automáticas y vincula 
                observaciones levantadas en cada inspección.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Observaciones/NC</h3>
              <p className="text-gray-600 text-sm">
                Seguimiento completo desde apertura hasta cierre, con estados, 
                responsables, fechas compromiso y evidencias.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Informes Automáticos</h3>
              <p className="text-gray-600 text-sm">
                Genera informes semanales, mensuales, fotográficos y de calidad 
                en minutos con plantillas configurables.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Auditoría Total</h3>
              <p className="text-gray-600 text-sm">
                Trazabilidad completa de todas las acciones: quién hizo qué, 
                cuándo y por qué. Todo registrado y navegable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Cómo comenzar?
            </h2>
            <p className="text-xl text-gray-600">
              Proceso simple para integrar nuestra plataforma en tu empresa
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Contáctanos</h3>
              <p className="text-sm text-gray-600">
                Escríbenos o agenda una reunión para conocer tus necesidades específicas.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Demo personalizada</h3>
              <p className="text-sm text-gray-600">
                Te mostramos la plataforma funcionando con ejemplos de tu industria.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Configuración</h3>
              <p className="text-sm text-gray-600">
                Configuramos plantillas, usuarios y permisos según tu estructura.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">¡Listo!</h3>
              <p className="text-sm text-gray-600">
                Comienza a usar la plataforma con capacitación incluida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para transformar tu gestión ITO?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Contáctanos para agendar una demostración y descubre cómo podemos 
            ayudarte a optimizar tus procesos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Solicitar demo
            </Button>
            <Button 
              variant="primary" 
              size="lg"
              onClick={onNavigateToLogin}
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              Ya tengo cuenta
            </Button>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Contacto
            </h2>
            <p className="text-xl text-gray-600">
              Escríbenos para solicitar acceso a la plataforma
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900 font-medium mb-2">
                  ℹ️ Importante: No hay registro automático
                </p>
                <p className="text-sm text-blue-800">
                  Para acceder a la plataforma, debes contactarnos directamente. 
                  Crearemos tu cuenta y configuraremos los accesos según las necesidades 
                  de tu empresa u organización.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <a href="mailto:contacto@plataformaito.cl" className="text-blue-600 hover:text-blue-700">
                      contacto@plataformaito.cl
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Teléfono</p>
                    <a href="tel:+56912345678" className="text-blue-600 hover:text-blue-700">
                      +56 9 1234 5678
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Ubicación</p>
                    <p className="text-gray-600">Santiago, Chile</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t">
                <p className="text-sm text-gray-600 text-center">
                  Responderemos tu solicitud en un plazo máximo de 24 horas hábiles
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">ITO</span>
                </div>
                <span className="font-bold text-lg">Plataforma ITO</span>
              </div>
              <p className="text-gray-400 text-sm">
                Soluciones tecnológicas para la gestión profesional de inspección 
                técnica de obras. Automatización, trazabilidad y eficiencia.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Plataforma</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={onNavigateToLogin} className="hover:text-white transition-colors">Acceder</button></li>
                <li><button className="hover:text-white transition-colors">Funcionalidades</button></li>
                <li><button className="hover:text-white transition-colors">Casos de uso</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button className="hover:text-white transition-colors">Sobre nosotros</button></li>
                <li><button onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Contacto</button></li>
                <li><button className="hover:text-white transition-colors">Solicitar demo</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-sm text-gray-400">
              © 2026 Plataforma ITO. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
