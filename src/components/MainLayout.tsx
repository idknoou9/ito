import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  FolderKanban, 
  ClipboardList, 
  AlertCircle, 
  FileText, 
  MessageSquare, 
  CheckSquare, 
  DollarSign, 
  TrendingUp, 
  FileBarChart, 
  Users, 
  Shield, 
  Settings,
  Menu,
  X,
  Search,
  Plus,
  Bell,
  ChevronDown,
  Calendar,
  Upload,
  Building2,
  Inbox,
  Layers
} from 'lucide-react';
import { CreateVisitModal } from './modals/CreateVisitModal';
import { CreateObservationModal } from './modals/CreateObservationModal';
import { UploadDocumentModal } from './modals/UploadDocumentModal';
import { CreateRDIModal } from './modals/CreateRDIModal';
import { ProjectSwitcherModal } from './modals/ProjectSwitcherModal';
import { GlobalSearch } from './GlobalSearch';

interface MainLayoutProps {
  children: React.ReactNode;
  currentView: string;
  onNavigate: (view: any) => void;
  user: any;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projects', label: 'Proyectos', icon: FolderKanban },
  { id: 'visits', label: 'Visitas', icon: ClipboardList },
  { id: 'observations', label: 'Observaciones', icon: AlertCircle },
  { id: 'documents', label: 'Documentos', icon: FileText },
  { id: 'rdi', label: 'RDI / RFI', icon: MessageSquare },
  { id: 'quality', label: 'Calidad / Protocolos', icon: CheckSquare },
  { id: 'payment-states', label: 'Estados de Pago', icon: DollarSign },
  { id: 'changes', label: 'Cambios / Aumentos', icon: TrendingUp },
  { id: 'reports', label: 'Informes', icon: FileBarChart },
  { id: 'users', label: 'Usuarios & Permisos', icon: Users },
  { id: 'audit', label: 'Auditoría', icon: Shield },
  { id: 'settings', label: 'Configuración', icon: Settings },
];

export function MainLayout({ children, currentView, onNavigate, user }: MainLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Cerrado por defecto en móvil
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCreateMenuOpen, setIsCreateMenuOpen] = useState(false);
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [showObservationModal, setShowObservationModal] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [showRDIModal, setShowRDIModal] = useState(false);
  const [showProjectSwitcher, setShowProjectSwitcher] = useState(false);
  const [showGlobalSearch, setShowGlobalSearch] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState('1');

  // Cmd+K para búsqueda global
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowGlobalSearch(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Detectar tamaño de pantalla para sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Cerrar dropdowns cuando se hace clic fuera
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.dropdown-trigger')) {
        setIsProfileOpen(false);
        setIsCreateMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);
  
  // Sidebar minimalista - solo lo esencial
  const organizationMenu = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Proyectos', icon: FolderKanban },
    { id: 'documents', label: 'Documentos', icon: FileText },
    { id: 'planos', label: 'Planos', icon: Layers },
    { id: 'quality', label: 'Protocolos', icon: CheckSquare },
    { id: 'reports', label: 'Informes', icon: FileBarChart },
    { id: 'audit', label: 'Auditoría', icon: Shield },
    { id: 'settings', label: 'Administración', icon: Settings },
  ];

  const projectMenu = organizationMenu;
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Overlay para móvil */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out z-30 w-64 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">ITO</span>
              </div>
              <span className="font-semibold text-gray-900">Plataforma ITO</span>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg lg:hidden"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            {organizationMenu.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id as any);
                    if (window.innerWidth < 1024) setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-6 py-2.5 text-sm transition-colors ${
                    isActive 
                      ? 'text-blue-600 bg-blue-50 border-r-2 border-blue-600' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64 transition-all duration-300">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 sticky top-0 z-10">
          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>

            <button 
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 rounded-lg"
              onClick={() => setShowGlobalSearch(true)}
            >
              <Search className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-500 hidden md:block">Buscar...</span>
              <kbd className="hidden md:block px-1.5 py-0.5 text-xs bg-gray-100 border border-gray-300 rounded">⌘K</kbd>
            </button>

            {/* Botón búsqueda móvil */}
            <button 
              className="sm:hidden p-2 hover:bg-gray-100 rounded-lg"
              onClick={() => setShowGlobalSearch(true)}
            >
              <Search className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            {/* Selector de proyecto - oculto en móvil pequeño */}
            <button 
              className="hidden md:flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 rounded-lg"
              onClick={() => setShowProjectSwitcher(true)}
            >
              <Building2 className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-900 hidden lg:block">Edificio Costanera Business</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="relative">
              <button 
                className="flex items-center gap-2 px-2 md:px-3 py-1.5 hover:bg-blue-700 bg-blue-600 text-white rounded-lg"
                onClick={() => setIsCreateMenuOpen(!isCreateMenuOpen)}
              >
                <Plus className="w-4 h-4" />
                <span className="text-sm font-medium hidden sm:block">Crear</span>
                <ChevronDown className="w-4 h-4 hidden sm:block" />
              </button>

              {isCreateMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  <button 
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                    onClick={() => { setShowVisitModal(true); setIsCreateMenuOpen(false); }}
                  >
                    <Calendar className="w-4 h-4 text-gray-600" />
                    <span>Nueva visita</span>
                  </button>
                  <button 
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                    onClick={() => { setShowObservationModal(true); setIsCreateMenuOpen(false); }}
                  >
                    <AlertCircle className="w-4 h-4 text-gray-600" />
                    <span>Nueva observación</span>
                  </button>
                  <button 
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                    onClick={() => { setShowDocumentModal(true); setIsCreateMenuOpen(false); }}
                  >
                    <Upload className="w-4 h-4 text-gray-600" />
                    <span>Subir documento</span>
                  </button>
                  <button 
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                    onClick={() => { setShowRDIModal(true); setIsCreateMenuOpen(false); }}
                  >
                    <MessageSquare className="w-4 h-4 text-gray-600" />
                    <span>Nueva RDI/RFI</span>
                  </button>
                  <hr className="my-1" />
                  <button 
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                    onClick={() => { onNavigate('reports'); setIsCreateMenuOpen(false); }}
                  >
                    <FileBarChart className="w-4 h-4 text-gray-600" />
                    <span>Generar informe</span>
                  </button>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 pl-3 pr-2 py-1.5 hover:bg-gray-100 rounded-lg"
              >
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{user.name}</div>
                  <div className="text-xs text-gray-500">{user.role}</div>
                </div>
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full"
                />
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
                  <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50">
                    Mi perfil
                  </button>
                  <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50">
                    Configuración
                  </button>
                  <hr className="my-1" />
                  <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50">
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>

      {/* Modals */}
      <CreateVisitModal 
        isOpen={showVisitModal} 
        onClose={() => setShowVisitModal(false)} 
      />
      <CreateObservationModal 
        isOpen={showObservationModal} 
        onClose={() => setShowObservationModal(false)} 
      />
      <UploadDocumentModal 
        isOpen={showDocumentModal} 
        onClose={() => setShowDocumentModal(false)} 
      />
      <CreateRDIModal 
        isOpen={showRDIModal} 
        onClose={() => setShowRDIModal(false)} 
      />
      <ProjectSwitcherModal 
        isOpen={showProjectSwitcher}
        onClose={() => setShowProjectSwitcher(false)}
        onSelectProject={(projectId) => {
          setSelectedProjectId(projectId);
          onNavigate('project-detail', projectId);
        }}
        currentProjectId={selectedProjectId}
      />
      <GlobalSearch 
        isOpen={showGlobalSearch}
        onClose={() => setShowGlobalSearch(false)}
        onNavigate={onNavigate}
      />
    </div>
  );
}