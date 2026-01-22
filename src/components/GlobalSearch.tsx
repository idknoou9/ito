import { useState, useEffect } from 'react';
import { Search, FileText, AlertCircle, MessageSquare, Calendar, Building2, X } from 'lucide-react';
import { Badge } from './ui/Badge';

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: any, projectId?: string, itemId?: string) => void;
}

export function GlobalSearch({ isOpen, onClose, onNavigate }: GlobalSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);

  // Simular búsqueda
  useEffect(() => {
    if (query.length > 0) {
      // Datos simulados de búsqueda
      const mockResults = [
        { id: '1', type: 'document', title: 'Plano estructural Rev 05', project: 'Edificio Costanera', module: 'Planos', projectId: '1' },
        { id: '2', type: 'observation', title: 'OBS-142: Instalación eléctrica', project: 'Mall La Florida', module: 'Observaciones', projectId: '3' },
        { id: '3', type: 'rdi', title: 'RDI-023: Modificación vigas', project: 'Centro Logístico', module: 'RDI', projectId: '2' },
        { id: '4', type: 'visit', title: 'Visita terreno 12/01/2026', project: 'Edificio Costanera', module: 'Visitas', projectId: '1' },
        { id: '5', type: 'protocol', title: 'PROT-045: Hormigonado Piso 8', project: 'Edificio Costanera', module: 'Calidad', projectId: '1' },
        { id: '6', type: 'project', title: 'Edificio Costanera Business', project: null, module: 'Proyectos', projectId: '1' }
      ];

      // Filtrar según query
      const filtered = mockResults.filter(r => 
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        (r.project && r.project.toLowerCase().includes(query.toLowerCase()))
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'document': return <FileText className="w-4 h-4" />;
      case 'observation': return <AlertCircle className="w-4 h-4" />;
      case 'rdi': return <MessageSquare className="w-4 h-4" />;
      case 'visit': return <Calendar className="w-4 h-4" />;
      case 'protocol': return <FileText className="w-4 h-4" />;
      case 'project': return <Building2 className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'document': return 'text-blue-600 bg-blue-100';
      case 'observation': return 'text-red-600 bg-red-100';
      case 'rdi': return 'text-orange-600 bg-orange-100';
      case 'visit': return 'text-green-600 bg-green-100';
      case 'protocol': return 'text-purple-600 bg-purple-100';
      case 'project': return 'text-indigo-600 bg-indigo-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleSelect = (result: any) => {
    if (result.type === 'project') {
      onNavigate('project-detail', result.projectId);
    } else {
      onNavigate(result.module.toLowerCase(), result.projectId, result.id);
    }
    onClose();
    setQuery('');
  };

  // Cerrar con ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-start justify-center z-50 p-4 pt-20">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl border border-gray-200">
        {/* Search Input */}
        <div className="flex items-center gap-3 p-4 border-b border-gray-200">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar documentos, observaciones, RDIs, visitas, proyectos..."
            className="flex-1 outline-none text-gray-900 placeholder-gray-400"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {results.length > 0 ? (
            <div className="p-2">
              {results.map((result, idx) => (
                <button
                  key={result.id}
                  onClick={() => handleSelect(result)}
                  className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                >
                  <div className={`w-8 h-8 rounded flex items-center justify-center ${getTypeColor(result.type)}`}>
                    {getIcon(result.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{result.title}</p>
                    {result.project && (
                      <p className="text-sm text-gray-500 truncate">{result.project}</p>
                    )}
                  </div>
                  <Badge variant="neutral" size="sm">{result.module}</Badge>
                </button>
              ))}
            </div>
          ) : query.length > 0 ? (
            <div className="p-12 text-center">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No se encontraron resultados para "{query}"</p>
            </div>
          ) : (
            <div className="p-12 text-center">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-sm font-medium text-gray-900 mb-1">Búsqueda global</p>
              <p className="text-sm text-gray-500">Empieza a escribir para buscar en todos los proyectos</p>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300">Cmd</kbd>
                <span>+</span>
                <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300">K</kbd>
                <span className="ml-2">para abrir</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
