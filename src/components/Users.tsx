import { Plus, Search, UserPlus, Shield } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { mockUsers } from '../data/mockData';

export function Users() {
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Admin':
      case 'Jefe ITO':
        return 'bg-purple-100 text-purple-700';
      case 'Inspector ITO':
        return 'bg-blue-100 text-blue-700';
      case 'Contratista':
        return 'bg-yellow-100 text-yellow-700';
      case 'Mandante':
        return 'bg-green-100 text-green-700';
      case 'Proyectista':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Usuarios & Permisos</h1>
          <p className="text-sm text-gray-500 mt-1">{mockUsers.length} usuarios activos</p>
        </div>
        <Button variant="primary" icon={<UserPlus className="w-4 h-4" />}>
          Invitar usuario
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar usuarios..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Todos los roles</option>
            <option>Admin</option>
            <option>Jefe ITO</option>
            <option>Inspector ITO</option>
            <option>Contratista</option>
            <option>Mandante</option>
            <option>Proyectista</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Interno y Externo</option>
            <option>Interno</option>
            <option>Externo</option>
          </select>
        </div>
      </Card>

      {/* Users List */}
      <div className="space-y-3">
        {mockUsers.map((user) => (
          <Card key={user.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-semibold text-gray-600">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-gray-900">{user.name}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                    <Badge variant={user.type === 'Interno' ? 'info' : 'neutral'} size="sm">
                      {user.type}
                    </Badge>
                    <Badge variant={user.status === 'Activo' ? 'success' : 'neutral'} size="sm">
                      {user.status}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-2">{user.email}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>Proyectos: {user.projects.length}</span>
                    <span>•</span>
                    <span>Último acceso: {user.lastAccess}</span>
                  </div>
                  
                  {user.projects.length > 0 && (
                    <div className="mt-2">
                      <div className="flex flex-wrap gap-2">
                        {user.projects.map((project, i) => (
                          <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {project}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 ml-4">
                <Button variant="ghost" size="sm" icon={<Shield className="w-4 h-4" />}>
                  Permisos
                </Button>
                <Button variant="secondary" size="sm">
                  Editar
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Roles & Permissions Info */}
      <Card className="p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Roles y permisos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              role: 'Admin',
              description: 'Acceso total a la plataforma',
              permissions: ['Gestión de usuarios', 'Todos los proyectos', 'Configuración sistema']
            },
            {
              role: 'Jefe ITO',
              description: 'Gestión completa de proyectos',
              permissions: ['Crear proyectos', 'Aprobar documentos', 'Generar informes', 'Gestionar usuarios proyecto']
            },
            {
              role: 'Inspector ITO',
              description: 'Inspección y control',
              permissions: ['Visitas', 'Observaciones', 'Protocolos', 'Subir documentos']
            },
            {
              role: 'Contratista',
              description: 'Acceso limitado a asignaciones',
              permissions: ['Ver observaciones asignadas', 'Subir evidencias', 'Estados de pago', 'RDI']
            },
            {
              role: 'Mandante',
              description: 'Seguimiento y aprobación',
              permissions: ['Ver informes', 'Ver documentos', 'Aprobar estados de pago', 'Ver avance']
            },
            {
              role: 'Proyectista',
              description: 'Responder consultas técnicas',
              permissions: ['Ver documentos compartidos', 'Responder RDI', 'Subir planos']
            }
          ].map((roleInfo, i) => (
            <div key={i} className="p-4 border border-gray-200 rounded-lg">
              <div className={`inline-flex px-2.5 py-1 rounded-full text-sm font-medium mb-2 ${getRoleColor(roleInfo.role)}`}>
                {roleInfo.role}
              </div>
              <p className="text-sm text-gray-600 mb-3">{roleInfo.description}</p>
              <ul className="space-y-1">
                {roleInfo.permissions.map((perm, j) => (
                  <li key={j} className="text-xs text-gray-500 flex items-center gap-1">
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    {perm}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
