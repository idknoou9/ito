import { projectId, publicAnonKey } from './supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-f9efbcd1`;

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${publicAnonKey}`
};

// Projects
export const api = {
  projects: {
    list: async () => {
      const res = await fetch(`${API_BASE}/projects`, { headers });
      return res.json();
    },
    get: async (id: string) => {
      const res = await fetch(`${API_BASE}/projects/${id}`, { headers });
      return res.json();
    },
    create: async (data: any) => {
      const res = await fetch(`${API_BASE}/projects`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data)
      });
      return res.json();
    }
  },

  milestones: {
    list: async (projectId: string) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/milestones`, { headers });
      return res.json();
    },
    create: async (projectId: string, data: any) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/milestones`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data)
      });
      return res.json();
    }
  },

  documents: {
    list: async (projectId: string) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/documents`, { headers });
      return res.json();
    },
    create: async (projectId: string, data: any) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/documents`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data)
      });
      return res.json();
    }
  },

  visits: {
    list: async (projectId: string) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/visits`, { headers });
      return res.json();
    },
    create: async (projectId: string, data: any) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/visits`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data)
      });
      return res.json();
    }
  },

  observations: {
    list: async (projectId: string) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/observations`, { headers });
      return res.json();
    },
    create: async (projectId: string, data: any) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/observations`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data)
      });
      return res.json();
    }
  },

  protocols: {
    templates: async () => {
      const res = await fetch(`${API_BASE}/protocol-templates`, { headers });
      return res.json();
    },
    executions: async (projectId: string) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/protocol-executions`, { headers });
      return res.json();
    }
  },

  rdi: {
    list: async (projectId: string) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/rdi`, { headers });
      return res.json();
    }
  },

  audit: {
    list: async (projectId: string) => {
      const res = await fetch(`${API_BASE}/projects/${projectId}/audit`, { headers });
      return res.json();
    },
    create: async (data: any) => {
      const res = await fetch(`${API_BASE}/audit`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data)
      });
      return res.json();
    }
  }
};
