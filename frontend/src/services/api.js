import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:5000",
    headers: {
        "Content-Type": "application/json",
    },
});

API.interceptors.response.use(
    (res) => res,
    (err) => {
        console.error("API Error:", err?.response?.data || err.message);
        return Promise.reject(err);
    }
);


// ===== ORG =====
export const getOrgs = () => API.get("/orgs");
export const createOrg = (data) => API.post("/orgs", data);

export const getOrgById = (orgId) =>
    API.get(`/orgs/${orgId}`);

// ===== APPLICATION =====
export const getApplications = (orgId) =>
    API.get(`/apps?orgId=${orgId}`);

export const createApplication = (data) =>
    API.post("/apps", data);


export const getApplicationById = (id) =>
    API.get(`/apps/${id}`);

export const createWorkflow = (data) =>
    API.post("/workflows", data);



export const createComponent = (data) =>
    API.post("/components", data);



export const getComponents = (appId) =>
    API.get(`/components?appId=${appId}`);

export const createWorkflowTemplate = (data) =>
    API.post("/workflow-templates", data);


export const getWorkflowTemplates = (appId) =>
    API.get(`/workflow-templates?appId=${appId}`);

export const getWorkflowTemplateById = (id) =>
    API.get(`/workflow-templates/${id}`);

export const runWorkflow = (data) =>
    API.post("/workflows", data);


export const getWorkflows = (appId) =>
    API.get(`/workflows?appId=${appId}`);

export const getWorkflowById = (id) =>
    API.get(`/workflows/${id}`);

export const updateWorkflowStep = (runId, step, data) =>
    API.put(`/workflows/${runId}/steps/${step}`, data);