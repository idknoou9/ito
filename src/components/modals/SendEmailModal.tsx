import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Mail, Paperclip, Users, FileText, CheckCircle } from 'lucide-react';

interface SendEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  attachedDocument?: any;
  prefilledSubject?: string;
  prefilledRecipients?: string[];
}

export function SendEmailModal({ 
  isOpen, 
  onClose, 
  attachedDocument,
  prefilledSubject,
  prefilledRecipients = []
}: SendEmailModalProps) {
  const [formData, setFormData] = useState({
    to: prefilledRecipients,
    cc: [] as string[],
    subject: prefilledSubject || '',
    message: '',
    template: ''
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const availableRecipients = [
    { email: 'jperez@constructoraabc.cl', name: 'Juan Pérez - Contratista', role: 'Contratista' },
    { email: 'asilva@inmobiliariadelsur.cl', name: 'Ana Silva - Mandante', role: 'Mandante' },
    { email: 'mgonzalez@ito.cl', name: 'María González - ITO', role: 'ITO' },
    { email: 'plagos@calculista.cl', name: 'Pedro Lagos - Calculista', role: 'Proyectista' }
  ];

  const emailTemplates = [
    { 
      id: 'observation', 
      name: 'Notificación de Observación',
      subject: 'Nueva observación asignada - [PROYECTO]',
      body: 'Estimado/a,\n\nSe ha levantado una nueva observación que requiere su atención:\n\n[DETALLES]\n\nFecha compromiso: [FECHA]\n\nSaludos cordiales,\nEquipo ITO'
    },
    {
      id: 'document',
      name: 'Compartir Documento',
      subject: 'Documento compartido - [NOMBRE_DOC]',
      body: 'Estimado/a,\n\nSe ha compartido el siguiente documento:\n\n[DOCUMENTO]\n\nPuede acceder al documento desde la plataforma ITO.\n\nSaludos cordiales,\nEquipo ITO'
    },
    {
      id: 'rdi',
      name: 'Solicitud RDI/RFI',
      subject: 'RDI [CODIGO] - Requiere respuesta',
      body: 'Estimado/a,\n\nSe ha generado una nueva solicitud de información:\n\n[DETALLES]\n\nFecha requerida: [FECHA]\n\nSaludos cordiales,\nEquipo ITO'
    },
    {
      id: 'payment',
      name: 'Estado de Pago',
      subject: 'Estado de Pago N°[NUM] - Revisión',
      body: 'Estimado/a,\n\nEl estado de pago se encuentra en revisión:\n\n[DETALLES]\n\nSaludos cordiales,\nEquipo ITO'
    }
  ];

  const handleSend = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setTimeout(() => {
        alert('✅ Correo enviado y registrado en el historial del proyecto');
        onClose();
        setSent(false);
        setFormData({
          to: [],
          cc: [],
          subject: '',
          message: '',
          template: ''
        });
      }, 1500);
    }, 1500);
  };

  const handleTemplateSelect = (templateId: string) => {
    const template = emailTemplates.find(t => t.id === templateId);
    if (template) {
      setFormData({
        ...formData,
        template: templateId,
        subject: template.subject,
        message: template.body
      });
    }
  };

  const toggleRecipient = (email: string) => {
    setFormData(prev => ({
      ...prev,
      to: prev.to.includes(email)
        ? prev.to.filter(e => e !== email)
        : [...prev.to, email]
    }));
  };

  if (sent) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Correo enviado" size="md">
        <div className="py-12 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Correo enviado exitosamente
          </h3>
          <p className="text-sm text-gray-600">
            El mensaje ha sido enviado y registrado en el historial del proyecto
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Enviar correo" size="lg">
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex gap-3">
            <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900 mb-1">
                Correo integrado con trazabilidad
              </p>
              <p className="text-xs text-blue-700">
                Todos los correos enviados desde la plataforma quedan registrados automáticamente
                en el historial del proyecto con fecha, destinatarios y adjuntos.
              </p>
            </div>
          </div>
        </div>

        {/* Template Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Usar plantilla (opcional)
          </label>
          <select
            value={formData.template}
            onChange={(e) => handleTemplateSelect(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sin plantilla</option>
            {emailTemplates.map(template => (
              <option key={template.id} value={template.id}>
                {template.name}
              </option>
            ))}
          </select>
        </div>

        {/* Recipients */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Destinatarios <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            {availableRecipients.map(recipient => (
              <label key={recipient.email} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.to.includes(recipient.email)}
                  onChange={() => toggleRecipient(recipient.email)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{recipient.name}</p>
                  <p className="text-xs text-gray-500">{recipient.email}</p>
                </div>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">{recipient.role}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Subject */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Asunto <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            placeholder="Asunto del correo"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mensaje <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Escribe tu mensaje aquí..."
            rows={8}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Attached Document */}
        {attachedDocument && (
          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-blue-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Documento adjunto</p>
                <p className="text-xs text-gray-500">{attachedDocument.name} • {attachedDocument.size}</p>
              </div>
            </div>
          </div>
        )}

        {/* Additional Attachments */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Adjuntar archivos adicionales
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors cursor-pointer">
            <input type="file" multiple className="hidden" id="email-attachments" />
            <label htmlFor="email-attachments" className="cursor-pointer">
              <div className="flex flex-col items-center gap-2">
                <Paperclip className="w-6 h-6 text-gray-400" />
                <p className="text-sm text-gray-600">Click para adjuntar archivos</p>
              </div>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <Button 
            variant="secondary" 
            onClick={onClose}
            disabled={sending}
          >
            Cancelar
          </Button>
          <Button 
            variant="primary"
            onClick={handleSend}
            disabled={formData.to.length === 0 || !formData.subject || !formData.message || sending}
            icon={<Mail className="w-4 h-4" />}
          >
            {sending ? 'Enviando...' : 'Enviar correo'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
