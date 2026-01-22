/**
 * ESQUEMA DE BASE DE DATOS COMPLETO - PLATAFORMA ITO
 * Arquitectura "cero desorden" con metadata obligatoria, estados, versionado y trazabilidad
 */

// Este archivo documenta el esquema completo de la base de datos
// Las tablas se crean mediante el KV store existente con estructura JSON

export interface Project {
  id: string;
  code: string; // Código único del proyecto
  name: string;
  client: string;
  contractor: string;
  location: string;
  startDate: string;
  expectedEndDate: string;
  currentStage: string;
  status: 'Anteproyecto' | 'En ejecución' | 'Recepción' | 'Cerrado';
  budget: number;
  progress: number; // % 0-100
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}

export interface Milestone {
  id: string;
  projectId: string;
  code: string;
  name: string; // Anteproyecto, Inicio de Obras, Excavación, Fundación, Obra Gruesa, Terminaciones, Recepción/Cierre
  order: number;
  progress: number; // % 0-100
  status: 'Pendiente' | 'En proceso' | 'Completado' | 'Observado';
  startDate: string | null;
  endDate: string | null;
  criticalPending: number; // Cantidad de pendientes críticos
  checklistItems: MilestoneChecklistItem[];
  createdAt: string;
  updatedAt: string;
}

export interface MilestoneChecklistItem {
  id: string;
  milestoneId: string;
  name: string;
  category: 'Documentales' | 'Terreno' | 'Seguridad'; // Para Inicio de Obras
  status: 'Pendiente' | 'Recibido' | 'En revisión' | 'Observado' | 'Aprobado' | 'Conforme' | 'No conforme';
  isCritical: boolean;
  documentId?: string; // Link a documento si aplica
  photoRequired: boolean;
  photos?: string[];
  comments?: string;
  dueDate?: string;
  completedAt?: string;
  completedBy?: string;
}

export interface Document {
  id: string;
  projectId: string;
  code: string; // Código automático DOC-001
  name: string;
  
  // Metadata obligatoria (regla cero desorden)
  type: string; // Tipo de documento
  discipline: 'ARQ' | 'EST' | 'MEP' | 'ADM' | 'CALIDAD' | 'FIN' | 'LEGAL';
  stage: string; // Etapa del proyecto
  date: string; // Fecha del documento
  issuer: string; // Emisor/Responsable
  
  // Versionado
  version: number; // 1, 2, 3...
  isActive: boolean; // Solo uno vigente por tipo/disciplina/etapa
  previousVersionId?: string;
  
  // Estado y workflow
  status: 'Borrador' | 'En revisión' | 'Observado' | 'Aprobado' | 'Vigente' | 'Reemplazado';
  
  // Archivo
  fileUrl: string;
  fileType: string;
  fileSize: number;
  
  // Metadata opcional
  location?: string;
  tags?: string[];
  permissions?: string; // Control de acceso
  
  // Firmas
  requiresSignature: boolean;
  signatures?: Signature[];
  
  // Auditoría
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
  history: AuditEntry[];
}

export interface DrawingSet {
  id: string;
  projectId: string;
  code: string; // SET-001
  name: string;
  date: string;
  discipline: 'ARQ' | 'EST' | 'MEP' | 'ESP';
  revision: string; // R0, R1, R2...
  isActive: boolean; // Solo uno vigente
  status: 'Borrador' | 'En revisión' | 'Aprobado' | 'Vigente' | 'Reemplazado';
  transmittalId?: string;
  sheets: DrawingSheet[];
  createdAt: string;
  createdBy: string;
}

export interface DrawingSheet {
  id: string;
  setId: string;
  projectId: string;
  code: string; // A-01, E-02, etc.
  name: string;
  discipline: 'ARQ' | 'EST' | 'MEP' | 'ESP';
  revision: string;
  isActive: boolean;
  fileUrl: string;
  thumbnailUrl?: string;
  status: 'Borrador' | 'En revisión' | 'Aprobado' | 'Vigente';
  comments?: string;
  createdAt: string;
}

export interface Transmittal {
  id: string;
  projectId: string;
  code: string; // TRA-001
  name: string;
  type: 'Entrega' | 'Devolución' | 'Revisión';
  from: string;
  to: string;
  date: string;
  description: string;
  documents: string[]; // IDs de documentos
  drawings: string[]; // IDs de planos
  status: 'Pendiente' | 'Enviado' | 'Recibido' | 'Observado' | 'Aprobado';
  dueDate?: string;
  responseDate?: string;
  responseComments?: string;
  requiresSignature: boolean;
  signatures?: Signature[];
  createdAt: string;
  createdBy: string;
}

export interface RDI {
  id: string;
  projectId: string;
  code: string; // RDI-001 o RFI-001
  type: 'RDI' | 'RFI';
  subject: string;
  description: string;
  discipline: 'ARQ' | 'EST' | 'MEP' | 'ESP' | 'ADMIN';
  priority: 'Baja' | 'Media' | 'Alta' | 'Crítica';
  status: 'Abierta' | 'En proceso' | 'Respondida' | 'Cerrada';
  
  from: string; // Quien genera
  to: string; // Destinatario
  
  dueDate: string;
  responseDate?: string;
  
  // Enlaces
  relatedDocuments?: string[];
  relatedDrawings?: string[];
  relatedObservations?: string[];
  
  // Chat/Timeline
  messages: RDIMessage[];
  
  // Adjuntos
  attachments: string[];
  
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  closedAt?: string;
  closedBy?: string;
}

export interface RDIMessage {
  id: string;
  rdiId: string;
  from: string;
  message: string;
  attachments?: string[];
  createdAt: string;
}

export interface Visit {
  id: string;
  projectId: string;
  code: string; // VIS-001
  date: string;
  time: string;
  duration?: number; // minutos
  stage: string;
  objective: string;
  location?: string;
  
  // Participantes
  inspector: string;
  attendees: string[];
  
  // Checklist rápido
  checklistItems?: VisitChecklistItem[];
  
  // Resultados
  observationsCreated: number;
  photosCount: number;
  photos?: string[];
  notes: string;
  
  // Acta
  actaGenerated: boolean;
  actaUrl?: string;
  
  // Firmas
  requiresSignature: boolean;
  signatures?: Signature[];
  
  status: 'Programada' | 'En curso' | 'Completada' | 'Cancelada';
  
  createdAt: string;
  createdBy: string;
  updatedAt: string;
}

export interface VisitChecklistItem {
  id: string;
  name: string;
  status: 'Conforme' | 'Observado' | 'No conforme';
  photo?: string;
  comment?: string;
}

export interface Observation {
  id: string;
  projectId: string;
  code: string; // OBS-001 o NC-001
  type: 'Observación' | 'No Conformidad';
  
  title: string;
  description: string;
  
  // Clasificación
  severity: 'Baja' | 'Media' | 'Alta' | 'Crítica';
  discipline: 'ARQ' | 'EST' | 'MEP' | 'CALIDAD' | 'SEGURIDAD';
  stage: string;
  location: string;
  
  // Responsabilidad
  responsible: string; // Contratista/Subcontratista
  assignedTo: string;
  
  // Fechas
  detectedDate: string;
  dueDate: string;
  resolvedDate?: string;
  verifiedDate?: string;
  
  // Estado
  status: 'Abierta' | 'En proceso' | 'Resuelta' | 'Verificada' | 'Cerrada' | 'Rechazada';
  
  // Evidencias
  photos: string[];
  beforePhotos: string[];
  afterPhotos?: string[];
  
  // Enlaces
  visitId?: string;
  protocolId?: string;
  rdiId?: string;
  
  // Cierre
  resolutionDescription?: string;
  requiresSignature: boolean;
  signatures?: Signature[];
  
  // Auditoría
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  closedAt?: string;
  closedBy?: string;
  history: AuditEntry[];
}

export interface ProtocolTemplate {
  id: string;
  code: string; // TPL-001
  name: string;
  description: string;
  discipline: 'CALIDAD' | 'EST' | 'ARQ' | 'MEP';
  stage: string;
  
  sections: ProtocolSection[];
  
  isActive: boolean;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
}

export interface ProtocolSection {
  id: string;
  name: string;
  order: number;
  items: ProtocolItem[];
}

export interface ProtocolItem {
  id: string;
  name: string;
  isCritical: boolean; // Si falla un crítico, protocolo = Rechazado
  requiresPhoto: boolean;
  requiresComment: boolean;
}

export interface ProtocolExecution {
  id: string;
  projectId: string;
  templateId: string;
  code: string; // PROT-001
  
  // Datos específicos
  workItem: string; // Partida
  location: string;
  date: string;
  
  // Respuestas
  responses: ProtocolResponse[];
  
  // Resultado
  result: 'Aprobado' | 'Observado' | 'Rechazado';
  status: 'Borrador' | 'En revisión' | 'Pendiente firma' | 'Firmado' | 'Cerrado';
  
  // PDF y Firmas
  pdfGenerated: boolean;
  pdfUrl?: string;
  requiresSignature: boolean;
  signatures?: Signature[];
  
  // Observaciones generadas
  observationsCreated: string[]; // IDs de observaciones
  
  // Enlace a documento
  documentId?: string; // Se guarda en centro documental
  
  createdAt: string;
  createdBy: string;
  updatedAt: string;
}

export interface ProtocolResponse {
  itemId: string;
  response: 'Sí' | 'No' | 'N/A';
  photo?: string;
  comment?: string;
}

export interface PaymentState {
  id: string;
  projectId: string;
  code: string; // EEPP-001
  period: string; // Enero 2026
  month: number;
  year: number;
  
  amount: number;
  previousAdvance: number;
  currentAdvance: number;
  accumulatedAdvance: number;
  
  status: 'Borrador' | 'Presentado' | 'En revisión' | 'Observado' | 'Aprobado' | 'Pagado';
  
  submittedDate?: string;
  reviewDate?: string;
  approvalDate?: string;
  paymentDate?: string;
  
  documentId?: string; // PDF del estado de pago
  observations?: string;
  
  requiresSignature: boolean;
  signatures?: Signature[];
  
  createdAt: string;
  createdBy: string;
  updatedAt: string;
}

export interface Change {
  id: string;
  projectId: string;
  code: string; // CAM-001
  type: 'Aumento de obra' | 'Aumento de plazo' | 'Modificación';
  
  title: string;
  description: string;
  justification: string;
  
  // Impacto
  costImpact: number;
  timeImpact: number; // días
  
  status: 'Solicitado' | 'En evaluación' | 'Observado' | 'Aprobado' | 'Rechazado' | 'Ejecutado';
  
  requestedBy: string;
  requestDate: string;
  
  evaluationDate?: string;
  approvalDate?: string;
  
  // Documentación
  quotations?: string[]; // URLs de cotizaciones
  technicalDocuments?: string[];
  transmittalId?: string;
  
  requiresSignature: boolean;
  signatures?: Signature[];
  
  createdAt: string;
  createdBy: string;
  updatedAt: string;
}

export interface Report {
  id: string;
  projectId: string;
  code: string; // INF-001
  type: 'Semanal' | 'Mensual' | 'Fotográfico' | 'Calidad' | 'Final' | 'Personalizado';
  
  title: string;
  period: string;
  startDate: string;
  endDate: string;
  
  // Módulos incluidos
  includeVisits: boolean;
  includeObservations: boolean;
  includeProtocols: boolean;
  includeAdvance: boolean;
  includeRDI: boolean;
  includePhotos: boolean;
  
  // Generación
  status: 'Borrador' | 'Generando' | 'Generado' | 'Firmado';
  pdfUrl?: string;
  
  requiresSignature: boolean;
  signatures?: Signature[];
  
  createdAt: string;
  createdBy: string;
  generatedAt?: string;
}

export interface Signature {
  id: string;
  signerName: string;
  signerRole: string;
  signerEmail: string;
  status: 'Pendiente' | 'Firmado' | 'Rechazado';
  signedAt?: string;
  signatureUrl?: string; // URL de la firma digital
  ipAddress?: string;
  comments?: string;
}

export interface AuditEntry {
  id: string;
  entityType: string; // 'Document', 'Observation', 'Visit', etc.
  entityId: string;
  action: 'created' | 'updated' | 'deleted' | 'approved' | 'rejected' | 'signed';
  field?: string;
  oldValue?: any;
  newValue?: any;
  userId: string;
  userName: string;
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ITO Inspector' | 'ITO Jefe' | 'Admin' | 'Mandante' | 'Contratista' | 'Proyectista';
  company: string;
  phone?: string;
  avatar?: string;
  isActive: boolean;
  projects: string[]; // IDs de proyectos con acceso
  permissions: string[];
  createdAt: string;
  lastLogin?: string;
}

// Configuración de Anteproyecto
export interface PreProjectConfig {
  id: string;
  projectId: string;
  
  // Habilitantes para inicio (checklist preliminar)
  enablersChecklist: EnablerItem[];
  
  // Revisión de planos por especialidad
  drawingReviews: DrawingReview[];
  
  // Interferencias / Hallazgos
  issues: Issue[];
  
  createdAt: string;
  updatedAt: string;
}

export interface EnablerItem {
  id: string;
  name: string;
  status: 'Pendiente' | 'Recibido' | 'En revisión' | 'Observado' | 'Aprobado';
  documentId?: string;
  dueDate?: string;
  comments?: string;
}

export interface DrawingReview {
  id: string;
  discipline: 'ARQ' | 'EST' | 'MEP' | 'ESP';
  setId: string;
  status: 'Pendiente' | 'En revisión' | 'Observado' | 'Aprobado';
  reviewedBy?: string;
  reviewDate?: string;
  comments?: string;
}

export interface Issue {
  id: string;
  code: string; // ISS-001
  title: string;
  description: string;
  discipline: 'ARQ' | 'EST' | 'MEP' | 'ESP';
  severity: 'Baja' | 'Media' | 'Alta';
  status: 'Abierta' | 'En proceso' | 'Resuelta' | 'Cerrada';
  
  // Responsabilidad
  responsible: string; // Proyectista/Arquitecto
  assignedTo: string;
  dueDate: string;
  
  // Enlaces
  relatedDrawings?: string[];
  relatedDocuments?: string[];
  
  // Acciones
  rfiCreated?: string; // ID del RFI generado
  transmittalCreated?: string; // ID del transmittal
  
  createdAt: string;
  createdBy: string;
  resolvedAt?: string;
}
