import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-f9efbcd1/health", (c) => {
  return c.json({ status: "ok" });
});

// ============================================
// PROJECTS
// ============================================

app.get("/make-server-f9efbcd1/projects", async (c) => {
  try {
    const projects = await kv.getByPrefix("project:");
    return c.json({ success: true, data: projects });
  } catch (error) {
    console.log("Error fetching projects:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.get("/make-server-f9efbcd1/projects/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const project = await kv.get(`project:${id}`);
    if (!project) {
      return c.json({ success: false, error: "Project not found" }, 404);
    }
    return c.json({ success: true, data: project });
  } catch (error) {
    console.log("Error fetching project:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-f9efbcd1/projects", async (c) => {
  try {
    const body = await c.req.json();
    const id = crypto.randomUUID();
    const project = {
      ...body,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await kv.set(`project:${id}`, project);
    return c.json({ success: true, data: project });
  } catch (error) {
    console.log("Error creating project:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ============================================
// MILESTONES
// ============================================

app.get("/make-server-f9efbcd1/projects/:projectId/milestones", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const milestones = await kv.getByPrefix(`milestone:${projectId}:`);
    return c.json({ success: true, data: milestones });
  } catch (error) {
    console.log("Error fetching milestones:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-f9efbcd1/projects/:projectId/milestones", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const body = await c.req.json();
    const id = crypto.randomUUID();
    const milestone = {
      ...body,
      id,
      projectId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await kv.set(`milestone:${projectId}:${id}`, milestone);
    return c.json({ success: true, data: milestone });
  } catch (error) {
    console.log("Error creating milestone:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ============================================
// DOCUMENTS
// ============================================

app.get("/make-server-f9efbcd1/projects/:projectId/documents", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const documents = await kv.getByPrefix(`document:${projectId}:`);
    return c.json({ success: true, data: documents });
  } catch (error) {
    console.log("Error fetching documents:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-f9efbcd1/projects/:projectId/documents", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const body = await c.req.json();
    const id = crypto.randomUUID();
    
    // Auto-generate code
    const existingDocs = await kv.getByPrefix(`document:${projectId}:`);
    const code = `DOC-${String(existingDocs.length + 1).padStart(3, '0')}`;
    
    const document = {
      ...body,
      id,
      projectId,
      code,
      version: 1,
      isActive: true,
      history: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`document:${projectId}:${id}`, document);
    return c.json({ success: true, data: document });
  } catch (error) {
    console.log("Error creating document:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ============================================
// VISITS
// ============================================

app.get("/make-server-f9efbcd1/projects/:projectId/visits", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const visits = await kv.getByPrefix(`visit:${projectId}:`);
    return c.json({ success: true, data: visits });
  } catch (error) {
    console.log("Error fetching visits:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-f9efbcd1/projects/:projectId/visits", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const body = await c.req.json();
    const id = crypto.randomUUID();
    
    // Auto-generate code
    const existingVisits = await kv.getByPrefix(`visit:${projectId}:`);
    const code = `VIS-${String(existingVisits.length + 1).padStart(3, '0')}`;
    
    const visit = {
      ...body,
      id,
      projectId,
      code,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`visit:${projectId}:${id}`, visit);
    return c.json({ success: true, data: visit });
  } catch (error) {
    console.log("Error creating visit:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ============================================
// OBSERVATIONS
// ============================================

app.get("/make-server-f9efbcd1/projects/:projectId/observations", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const observations = await kv.getByPrefix(`observation:${projectId}:`);
    return c.json({ success: true, data: observations });
  } catch (error) {
    console.log("Error fetching observations:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-f9efbcd1/projects/:projectId/observations", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const body = await c.req.json();
    const id = crypto.randomUUID();
    
    // Auto-generate code
    const existingObs = await kv.getByPrefix(`observation:${projectId}:`);
    const prefix = body.type === 'No Conformidad' ? 'NC' : 'OBS';
    const code = `${prefix}-${String(existingObs.length + 1).padStart(3, '0')}`;
    
    const observation = {
      ...body,
      id,
      projectId,
      code,
      history: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`observation:${projectId}:${id}`, observation);
    return c.json({ success: true, data: observation });
  } catch (error) {
    console.log("Error creating observation:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ============================================
// PROTOCOLS
// ============================================

app.get("/make-server-f9efbcd1/protocol-templates", async (c) => {
  try {
    const templates = await kv.getByPrefix("protocol-template:");
    return c.json({ success: true, data: templates });
  } catch (error) {
    console.log("Error fetching protocol templates:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.get("/make-server-f9efbcd1/projects/:projectId/protocol-executions", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const executions = await kv.getByPrefix(`protocol-execution:${projectId}:`);
    return c.json({ success: true, data: executions });
  } catch (error) {
    console.log("Error fetching protocol executions:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ============================================
// RDI/RFI
// ============================================

app.get("/make-server-f9efbcd1/projects/:projectId/rdi", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const rdis = await kv.getByPrefix(`rdi:${projectId}:`);
    return c.json({ success: true, data: rdis });
  } catch (error) {
    console.log("Error fetching RDIs:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ============================================
// AUDIT LOG
// ============================================

app.get("/make-server-f9efbcd1/projects/:projectId/audit", async (c) => {
  try {
    const projectId = c.req.param("projectId");
    const auditEntries = await kv.getByPrefix(`audit:${projectId}:`);
    return c.json({ success: true, data: auditEntries });
  } catch (error) {
    console.log("Error fetching audit log:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-f9efbcd1/audit", async (c) => {
  try {
    const body = await c.req.json();
    const id = crypto.randomUUID();
    const auditEntry = {
      ...body,
      id,
      timestamp: new Date().toISOString(),
    };
    await kv.set(`audit:${body.projectId}:${id}`, auditEntry);
    return c.json({ success: true, data: auditEntry });
  } catch (error) {
    console.log("Error creating audit entry:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);