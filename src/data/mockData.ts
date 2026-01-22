export const mockUser = {
  id: '1',
  name: 'Carlos Mendoza',
  email: 'cmendoza@ito.cl',
  role: 'Jefe ITO',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
};

export const mockProjects = [
  {
    id: '1',
    name: 'Edificio Costanera Business',
    client: 'Inmobiliaria Del Sur',
    location: 'Av. Costanera 2450, Vitacura',
    status: 'En ejecución',
    currentStage: 'Obra gruesa',
    progress: 45,
    startDate: '2025-08-15',
    endDate: '2026-12-20',
    inspector: 'Carlos Mendoza',
    budget: 8500000000,
    openObservations: 12,
    criticalObservations: 3
  },
  {
    id: '2',
    name: 'Centro Logístico San Bernardo',
    client: 'LogiTech SpA',
    location: 'Ruta 5 Sur Km 18, San Bernardo',
    status: 'En ejecución',
    currentStage: 'Terminaciones',
    progress: 78,
    startDate: '2025-03-10',
    endDate: '2026-06-30',
    inspector: 'María González',
    budget: 6200000000,
    openObservations: 5,
    criticalObservations: 1
  },
  {
    id: '3',
    name: 'Ampliación Hospital Regional',
    client: 'Servicio de Salud',
    location: 'Av. Libertador 1250, Rancagua',
    status: 'En planificación',
    currentStage: 'Excavación',
    progress: 12,
    startDate: '2026-01-05',
    endDate: '2027-08-15',
    inspector: 'Carlos Mendoza',
    budget: 12000000000,
    openObservations: 2,
    criticalObservations: 0
  }
];

export const mockVisits = [
  {
    id: '1',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    date: '2026-01-13',
    time: '09:00',
    stage: 'Obra gruesa',
    objective: 'Inspección de estructura piso 8',
    inspector: 'Carlos Mendoza',
    attendees: ['Juan Pérez (Contratista)', 'Ana Silva (Mandante)'],
    observationsCount: 4,
    status: 'Completada',
    notes: 'Se revisó avance de losa piso 8. Se detectaron fisuras menores en columnas C-12 y C-15.',
    photos: 3
  },
  {
    id: '2',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    date: '2026-01-15',
    time: '14:00',
    stage: 'Obra gruesa',
    objective: 'Verificación de corrección de observaciones',
    inspector: 'Carlos Mendoza',
    attendees: ['Juan Pérez (Contratista)'],
    observationsCount: 0,
    status: 'Programada',
    notes: '',
    photos: 0
  },
  {
    id: '3',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    date: '2026-01-10',
    time: '10:30',
    stage: 'Fundaciones',
    objective: 'Inspección final fundaciones',
    inspector: 'Carlos Mendoza',
    attendees: ['Juan Pérez (Contratista)', 'Ana Silva (Mandante)', 'Pedro Lagos (Calculista)'],
    observationsCount: 2,
    status: 'Completada',
    notes: 'Fundaciones aprobadas. Se levantaron observaciones menores en impermeabilización.',
    photos: 8
  }
];

export const mockObservations = [
  {
    id: '1',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    title: 'Fisuras en columna C-12',
    description: 'Se detectan fisuras superficiales en columna C-12 del piso 8, posiblemente por fraguado acelerado.',
    category: 'Calidad',
    stage: 'Obra gruesa',
    location: 'Piso 8, eje C-12',
    responsible: 'Juan Pérez - Constructora ABC',
    severity: 'Media',
    status: 'En proceso',
    createdDate: '2026-01-13',
    dueDate: '2026-01-20',
    visitId: '1',
    attachments: 2,
    comments: 3
  },
  {
    id: '2',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    title: 'Falta baranda perimetral sector norte',
    description: 'No se ha instalado baranda de seguridad perimetral en sector norte del piso 7.',
    category: 'Seguridad',
    stage: 'Obra gruesa',
    location: 'Piso 7, perímetro norte',
    responsible: 'Juan Pérez - Constructora ABC',
    severity: 'Crítica',
    status: 'Abierta',
    createdDate: '2026-01-12',
    dueDate: '2026-01-14',
    visitId: '1',
    attachments: 1,
    comments: 1
  },
  {
    id: '3',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    title: 'Desfase en programación de enfierradura',
    description: 'Enfierradura de losa piso 9 presenta retraso de 3 días respecto a programación.',
    category: 'Avance',
    stage: 'Obra gruesa',
    location: 'Piso 9',
    responsible: 'Juan Pérez - Constructora ABC',
    severity: 'Baja',
    status: 'Abierta',
    createdDate: '2026-01-13',
    dueDate: '2026-01-17',
    visitId: '1',
    attachments: 0,
    comments: 0
  },
  {
    id: '4',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    title: 'Impermeabilización radier deficiente',
    description: 'Impermeabilización de radier presenta burbujas y mala adherencia en sector estacionamiento.',
    category: 'Calidad',
    stage: 'Fundaciones',
    location: 'Subterráneo -2, estacionamiento',
    responsible: 'Juan Pérez - Constructora ABC',
    severity: 'Media',
    status: 'Resuelta',
    createdDate: '2026-01-10',
    dueDate: '2026-01-12',
    resolvedDate: '2026-01-12',
    visitId: '3',
    attachments: 4,
    comments: 5
  }
];

export const mockDocuments = [
  {
    id: '1',
    projectId: '1',
    name: 'Contrato Principal',
    category: 'Contrato',
    version: 'v3',
    uploadDate: '2025-08-15',
    uploadedBy: 'Carlos Mendoza',
    size: '2.4 MB',
    format: 'PDF',
    status: 'Aprobado',
    sharedWith: ['Mandante', 'Contratista'],
    requiresSignature: true,
    signed: true
  },
  {
    id: '2',
    projectId: '1',
    name: 'Plano Arquitectura - Piso Tipo',
    category: 'Planos',
    version: 'v5',
    uploadDate: '2026-01-08',
    uploadedBy: 'Ana Silva',
    size: '8.7 MB',
    format: 'PDF',
    status: 'Vigente',
    sharedWith: ['Todos'],
    requiresSignature: false,
    signed: false
  },
  {
    id: '3',
    projectId: '1',
    name: 'Programación Enero 2026',
    category: 'Programación',
    version: 'v2',
    uploadDate: '2026-01-02',
    uploadedBy: 'Juan Pérez',
    size: '456 KB',
    format: 'PDF',
    status: 'En revisión',
    sharedWith: ['ITO', 'Mandante'],
    requiresSignature: false,
    signed: false
  },
  {
    id: '4',
    projectId: '1',
    name: 'Protocolo Hormigón Losa Piso 8',
    category: 'Protocolos',
    version: 'v1',
    uploadDate: '2026-01-13',
    uploadedBy: 'Carlos Mendoza',
    size: '1.2 MB',
    format: 'PDF',
    status: 'Aprobado',
    sharedWith: ['Contratista', 'Mandante'],
    requiresSignature: true,
    signed: true
  },
  {
    id: '5',
    projectId: '1',
    name: 'Estado de Pago N°5',
    category: 'Estados de Pago',
    version: 'v2',
    uploadDate: '2026-01-10',
    uploadedBy: 'Juan Pérez',
    size: '3.1 MB',
    format: 'PDF',
    status: 'Observado',
    sharedWith: ['ITO', 'Mandante', 'Contratista'],
    requiresSignature: true,
    signed: false
  },
  {
    id: '6',
    projectId: '1',
    name: 'Informe Semanal 02-Ene-2026',
    category: 'Informes',
    version: 'v1',
    uploadDate: '2026-01-09',
    uploadedBy: 'Carlos Mendoza',
    size: '5.8 MB',
    format: 'PDF',
    status: 'Vigente',
    sharedWith: ['Mandante'],
    requiresSignature: false,
    signed: false
  }
];

export const mockRDIs = [
  {
    id: '1',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    code: 'RDI-001',
    subject: 'Modificación altura antepecho ventanas',
    description: 'Se requiere aclaración sobre altura de antepecho en ventanas de dormitorios. Plano indica 95cm pero normativa requiere 100cm.',
    discipline: 'Arquitectura',
    createdBy: 'Carlos Mendoza',
    createdDate: '2026-01-08',
    assignedTo: 'Estudio Arquitectos XYZ',
    requiredDate: '2026-01-15',
    status: 'Abierta',
    priority: 'Alta',
    attachments: 2,
    responses: 0
  },
  {
    id: '2',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    code: 'RDI-002',
    subject: 'Detalle encuentro losa-muro cortafuego',
    description: 'Solicito detalle constructivo de encuentro entre losa y muro cortafuego en piso 5.',
    discipline: 'Estructura',
    createdBy: 'Carlos Mendoza',
    createdDate: '2026-01-10',
    assignedTo: 'Oficina de Cálculo ABC',
    requiredDate: '2026-01-17',
    status: 'Respondida',
    priority: 'Media',
    attachments: 1,
    responses: 1,
    responseDate: '2026-01-12'
  },
  {
    id: '3',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    code: 'RDI-003',
    subject: 'Diámetro tubería matriz agua potable',
    description: 'Requiero confirmación de diámetro de matriz de agua potable. Especificación técnica indica 110mm pero plano muestra 90mm.',
    discipline: 'Instalaciones sanitarias',
    createdBy: 'Carlos Mendoza',
    createdDate: '2026-01-11',
    assignedTo: 'Ingeniería MEP Ltda.',
    requiredDate: '2026-01-18',
    status: 'Respondida',
    priority: 'Alta',
    attachments: 3,
    responses: 2,
    responseDate: '2026-01-13'
  }
];

export const mockPaymentStates = [
  {
    id: '1',
    projectId: '1',
    number: 5,
    period: 'Diciembre 2025',
    submittedDate: '2026-01-05',
    amount: 185000000,
    percentage: 8.5,
    status: 'Observado',
    submittedBy: 'Juan Pérez - Constructora ABC',
    reviewedBy: 'Carlos Mendoza',
    observations: 'Faltan respaldos de partida 3.2.5 y 3.3.1',
    attachments: 5
  },
  {
    id: '2',
    projectId: '1',
    number: 4,
    period: 'Noviembre 2025',
    submittedDate: '2025-12-05',
    amount: 210000000,
    percentage: 9.2,
    status: 'Firmado',
    submittedBy: 'Juan Pérez - Constructora ABC',
    reviewedBy: 'Carlos Mendoza',
    approvedDate: '2025-12-15',
    signedDate: '2025-12-18',
    observations: '',
    attachments: 7
  }
];

export const mockChanges = [
  {
    id: '1',
    projectId: '1',
    code: 'AO-001',
    title: 'Ampliación sala de máquinas',
    description: 'Ampliación de sala de máquinas en subterráneo -1 por requerimiento de mandante. Se aumenta superficie en 25 m².',
    amount: 35000000,
    impactDays: 8,
    status: 'Aprobado mandante',
    proposedDate: '2025-12-10',
    approvedDate: '2025-12-28',
    category: 'Aumento de obra',
    proposedBy: 'Constructora ABC',
    attachments: 4
  },
  {
    id: '2',
    projectId: '1',
    code: 'AO-002',
    title: 'Modificación revestimiento fachada',
    description: 'Cambio de revestimiento de fachada de cerámica a porcelanato según solicitud mandante.',
    amount: 58000000,
    impactDays: 0,
    status: 'En revisión ITO',
    proposedDate: '2026-01-08',
    approvedDate: null,
    category: 'Aumento de obra',
    proposedBy: 'Constructora ABC',
    attachments: 6
  }
];

export const mockReports = [
  {
    id: '1',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    type: 'Informe Semanal',
    name: 'Informe Semanal 06-12 Enero 2026',
    createdDate: '2026-01-13',
    createdBy: 'Carlos Mendoza',
    period: '06-12 Enero 2026',
    status: 'Generado',
    format: 'PDF',
    size: '6.2 MB',
    sections: ['Resumen ejecutivo', 'Avance', 'Observaciones', 'Fotografías', 'Próximas actividades'],
    sharedWith: ['Mandante'],
    requiresSignature: false
  },
  {
    id: '2',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    type: 'Informe Mensual',
    name: 'Informe Mensual Diciembre 2025',
    createdDate: '2026-01-03',
    createdBy: 'Carlos Mendoza',
    period: 'Diciembre 2025',
    status: 'Firmado',
    format: 'PDF',
    size: '12.8 MB',
    sections: ['Resumen ejecutivo', 'Avance físico y financiero', 'Observaciones', 'RDI', 'Estados de pago', 'Fotografías'],
    sharedWith: ['Mandante', 'Contratista'],
    requiresSignature: true
  },
  {
    id: '3',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    type: 'Informe Fotográfico',
    name: 'Registro Fotográfico Semana 1 Enero',
    createdDate: '2026-01-09',
    createdBy: 'Carlos Mendoza',
    period: '02-05 Enero 2026',
    status: 'Generado',
    format: 'PDF',
    size: '18.4 MB',
    sections: ['Fotografías por sector', 'Fotografías de observaciones'],
    sharedWith: ['Todos'],
    requiresSignature: false
  },
  {
    id: '4',
    projectId: '1',
    projectName: 'Edificio Costanera Business',
    type: 'Informe de Calidad',
    name: 'Informe Calidad - Hormigones Diciembre',
    createdDate: '2026-01-02',
    createdBy: 'Carlos Mendoza',
    period: 'Diciembre 2025',
    status: 'Generado',
    format: 'PDF',
    size: '4.1 MB',
    sections: ['Protocolos aprobados', 'Ensayos', 'No conformidades'],
    sharedWith: ['Mandante', 'Contratista'],
    requiresSignature: true
  }
];

export const mockAuditLogs = [
  {
    id: '1',
    timestamp: '2026-01-13 14:35:22',
    user: 'Carlos Mendoza',
    action: 'Creó observación',
    entity: 'Observación #1 - Fisuras en columna C-12',
    project: 'Edificio Costanera Business',
    ip: '192.168.1.45'
  },
  {
    id: '2',
    timestamp: '2026-01-13 14:22:10',
    user: 'Carlos Mendoza',
    action: 'Completó visita',
    entity: 'Visita #1 - Inspección de estructura piso 8',
    project: 'Edificio Costanera Business',
    ip: '192.168.1.45'
  },
  {
    id: '3',
    timestamp: '2026-01-13 10:15:33',
    user: 'Juan Pérez',
    action: 'Subió documento',
    entity: 'Documento: Protocolo Hormigón Losa Piso 8',
    project: 'Edificio Costanera Business',
    ip: '201.45.123.78'
  },
  {
    id: '4',
    timestamp: '2026-01-13 09:05:12',
    user: 'Carlos Mendoza',
    action: 'Aprobó documento',
    entity: 'Documento: Protocolo Hormigón Losa Piso 8',
    project: 'Edificio Costanera Business',
    ip: '192.168.1.45'
  },
  {
    id: '5',
    timestamp: '2026-01-12 16:48:55',
    user: 'Ana Silva',
    action: 'Comentó en observación',
    entity: 'Observación #2 - Falta baranda perimetral',
    project: 'Edificio Costanera Business',
    ip: '190.34.56.89'
  }
];

export const mockUsers = [
  {
    id: '1',
    name: 'Carlos Mendoza',
    email: 'cmendoza@ito.cl',
    role: 'Jefe ITO',
    type: 'Interno',
    status: 'Activo',
    projects: ['Edificio Costanera Business', 'Ampliación Hospital Regional'],
    lastAccess: '2026-01-13 14:35'
  },
  {
    id: '2',
    name: 'María González',
    email: 'mgonzalez@ito.cl',
    role: 'Inspector ITO',
    type: 'Interno',
    status: 'Activo',
    projects: ['Centro Logístico San Bernardo'],
    lastAccess: '2026-01-13 11:20'
  },
  {
    id: '3',
    name: 'Juan Pérez',
    email: 'jperez@constructoraabc.cl',
    role: 'Contratista',
    type: 'Externo',
    status: 'Activo',
    projects: ['Edificio Costanera Business'],
    lastAccess: '2026-01-13 10:15'
  },
  {
    id: '4',
    name: 'Ana Silva',
    email: 'asilva@inmobiliariadelsur.cl',
    role: 'Mandante',
    type: 'Externo',
    status: 'Activo',
    projects: ['Edificio Costanera Business'],
    lastAccess: '2026-01-12 16:48'
  }
];

export const mockQualityProtocols = [
  {
    id: '1',
    projectId: '1',
    name: 'Protocolo Hormigón Estructural',
    category: 'Hormigón',
    stage: 'Obra gruesa',
    template: 'Hormigón H30',
    completedBy: 'Carlos Mendoza',
    completedDate: '2026-01-13',
    result: 'Aprobado',
    location: 'Losa piso 8',
    observations: 'Hormigón cumple con resistencia especificada',
    attachments: 3
  },
  {
    id: '2',
    projectId: '1',
    name: 'Protocolo Impermeabilización',
    category: 'Impermeabilización',
    stage: 'Fundaciones',
    template: 'Impermeabilización Subterráneos',
    completedBy: 'Carlos Mendoza',
    completedDate: '2026-01-10',
    result: 'Observado',
    location: 'Subterráneo -2',
    observations: 'Requiere refuerzo en juntas',
    attachments: 5
  }
];
