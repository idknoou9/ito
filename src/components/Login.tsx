import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-semibold text-gray-900">Plataforma ITO</h1>
            <p className="text-sm text-gray-500 mt-1">Inspección Técnica de Obras</p>
          </div>

          {/* Demo Credentials Notice */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm font-medium text-blue-900 mb-2">💡 Demo - Acceso directo</p>
            <p className="text-xs text-blue-700 mb-2">
              Esta es una demostración. Puedes ingresar con cualquier email/contraseña o usar:
            </p>
            <div className="bg-white rounded p-2 font-mono text-xs text-gray-700 space-y-1">
              <div><span className="text-gray-500">Email:</span> cmendoza@ito.cl</div>
              <div><span className="text-gray-500">Contraseña:</span> demo123</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="email"
              label="Email"
              placeholder="tu@email.cl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              label="Contraseña"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-gray-600">Recordarme</span>
              </label>
              <button type="button" className="text-blue-600 hover:text-blue-700">
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <Button type="submit" variant="primary" fullWidth>
              Iniciar sesión
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <button className="w-full py-2 text-sm text-gray-600 hover:text-gray-900">
              Acceso con SSO corporativo
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-6">
          © 2026 Plataforma ITO. Todos los derechos reservados.
        </p>
      </div>
    </div>
  );
}