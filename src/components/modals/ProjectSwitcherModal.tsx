import { Modal } from '../ui/Modal';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Building2, MapPin, TrendingUp, Search } from 'lucide-react';
import { mockProjects } from '../../data/mockData';
import { useState } from 'react';

interface ProjectSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  currentProjectId?: string;
}

export function ProjectSwitcherModal({ 
  isOpen, 
  onClose, 
  onSelectProject,
  currentProjectId 
}: ProjectSwitcherModalProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = mockProjects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'En ejecución': return 'success';
      case 'En planificación': return 'info';
      default: return 'neutral';
    }
  };

  const handleSelect = (projectId: string) => {
    onSelectProject(projectId);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cambiar de proyecto" size="lg">
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar proyectos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
        </div>

        {/* Projects Grid */}
        <div className="space-y-3 max-h-[500px] overflow-y-auto">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className={`p-4 cursor-pointer hover:shadow-md transition-all ${
                currentProjectId === project.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
              }`}
              onClick={() => handleSelect(project.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{project.name}</h3>
                      <p className="text-sm text-gray-500">{project.client}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 ml-12">
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge variant={getStatusVariant(project.status)}>{project.status}</Badge>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900">{project.progress}%</p>
                    <p className="text-xs text-gray-500">Avance</p>
                  </div>
                </div>
              </div>

              <div className="ml-12">
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {project.currentStage}
                  </span>
                  <span>•</span>
                  <span>{project.inspector}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div 
                    className="bg-blue-600 h-1.5 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No se encontraron proyectos</p>
          </div>
        )}
      </div>
    </Modal>
  );
}
