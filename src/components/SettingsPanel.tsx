import { Settings, Bell, Shield, Palette, Mail, Database, Users, Key } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { useState } from 'react';

export function SettingsPanel() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Configuración</h1>
        <p className="text-sm text-gray-500 mt-1">Gestiona la configuración de la plataforma</p>
      </div>

      {/* General Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Settings className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Configuración general</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Nombre de la organización</p>
              <p className="text-sm text-gray-500">ITO Inspección Técnica Obras</p>
            </div>
            <Button variant="ghost" size="sm">Editar</Button>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Zona horaria</p>
              <p className="text-sm text-gray-500">America/Santiago (UTC-3)</p>
            </div>
            <Button variant="ghost" size="sm">Cambiar</Button>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Idioma</p>
              <p className="text-sm text-gray-500">Español (Chile)</p>
            </div>
            <Button variant="ghost" size="sm">Cambiar</Button>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-gray-900">Formato de moneda</p>
              <p className="text-sm text-gray-500">CLP (Peso Chileno)</p>
            </div>
            <Button variant="ghost" size="sm">Cambiar</Button>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Notificaciones</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Notificaciones por correo</p>
              <p className="text-sm text-gray-500">Recibe alertas importantes por email</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Notificaciones push</p>
              <p className="text-sm text-gray-500">Alertas en tiempo real en navegador</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={pushNotifications}
                onChange={(e) => setPushNotifications(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-gray-900">Resumen diario</p>
              <p className="text-sm text-gray-500">Recibe un resumen de actividades cada día</p>
            </div>
            <Button variant="ghost" size="sm">Configurar</Button>
          </div>
        </div>
      </Card>

      {/* Security */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Seguridad y privacidad</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Autenticación de dos factores</p>
              <p className="text-sm text-gray-500">
                {twoFactor ? 'Activa - Mayor seguridad para tu cuenta' : 'Inactiva - Recomendamos activarla'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {twoFactor && <Badge variant="success" size="sm">Activa</Badge>}
              <Button 
                variant={twoFactor ? 'ghost' : 'primary'} 
                size="sm"
                onClick={() => setTwoFactor(!twoFactor)}
              >
                {twoFactor ? 'Desactivar' : 'Activar'}
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Cambiar contraseña</p>
              <p className="text-sm text-gray-500">Última modificación: Hace 3 meses</p>
            </div>
            <Button variant="ghost" size="sm">Cambiar</Button>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Sesiones activas</p>
              <p className="text-sm text-gray-500">2 dispositivos conectados</p>
            </div>
            <Button variant="ghost" size="sm">Ver</Button>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-gray-900">Registro de actividad</p>
              <p className="text-sm text-gray-500">Historial de accesos y cambios</p>
            </div>
            <Button variant="ghost" size="sm">Ver historial</Button>
          </div>
        </div>
      </Card>

      {/* Email Integration */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Mail className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Integración de correo</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Servidor SMTP</p>
              <p className="text-sm text-gray-500">smtp.ito.cl:587</p>
            </div>
            <Badge variant="success">Conectado</Badge>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Plantillas de correo</p>
              <p className="text-sm text-gray-500">8 plantillas configuradas</p>
            </div>
            <Button variant="ghost" size="sm">Editar</Button>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-gray-900">Firma de correo</p>
              <p className="text-sm text-gray-500">Firma personalizada para ITO</p>
            </div>
            <Button variant="ghost" size="sm">Editar</Button>
          </div>
        </div>
      </Card>

      {/* Data & Backup */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Database className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Datos y respaldo</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Respaldo automático</p>
              <p className="text-sm text-gray-500">Último respaldo: Hoy a las 03:00</p>
            </div>
            <Badge variant="success">Activo</Badge>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Exportar datos</p>
              <p className="text-sm text-gray-500">Descarga toda la información en formato CSV</p>
            </div>
            <Button variant="ghost" size="sm">Exportar</Button>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-gray-900">Almacenamiento utilizado</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-48 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
                <span className="text-sm text-gray-600">4.5 GB / 10 GB</span>
              </div>
            </div>
            <Button variant="ghost" size="sm">Ampliar</Button>
          </div>
        </div>
      </Card>

      {/* API & Integrations */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Key className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">API e integraciones</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">API REST</p>
              <p className="text-sm text-gray-500">Integración con aplicación móvil Flutter</p>
            </div>
            <Badge variant="success">Activa</Badge>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Webhooks</p>
              <p className="text-sm text-gray-500">Notificaciones a sistemas externos</p>
            </div>
            <Button variant="ghost" size="sm">Configurar</Button>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-gray-900">Claves API</p>
              <p className="text-sm text-gray-500">2 claves activas</p>
            </div>
            <Button variant="ghost" size="sm">Gestionar</Button>
          </div>
        </div>
      </Card>

      {/* Advanced */}
      <Card className="p-6 border-red-200">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-5 h-5 text-red-600" />
          <h2 className="text-lg font-semibold text-red-900">Zona de peligro</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-red-900">Eliminar todos los datos</p>
              <p className="text-sm text-red-600">Esta acción no se puede deshacer</p>
            </div>
            <Button variant="danger" size="sm">Eliminar</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
