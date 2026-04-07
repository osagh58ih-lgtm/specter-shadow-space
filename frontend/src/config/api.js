export const API_BASE_URL = "https://proj-6b3bfe7c-production.up.railway.app";

export const API_ENDPOINTS = {
  // Auth
  LOGIN: `${API_BASE_URL}/api/auth/login`,
  REGISTER: `${API_BASE_URL}/api/auth/register`,
  HEALTH: `${API_BASE_URL}/api/health`,

  // Projects
  PROJECTS: `${API_BASE_URL}/api/projects`,
  PROJECT: (id) => `${API_BASE_URL}/api/projects/${id}`,

  // HR / Employees
  EMPLOYEES: `${API_BASE_URL}/api/employees`,
  EMPLOYEE: (id) => `${API_BASE_URL}/api/employees/${id}`,
  ATTENDANCE: `${API_BASE_URL}/api/attendance`,

  // Inventory
  INVENTORY: `${API_BASE_URL}/api/inventory`,
  INVENTORY_ITEM: (id) => `${API_BASE_URL}/api/inventory/${id}`,

  // Accounting
  EXPENSES: `${API_BASE_URL}/api/expenses`,
  EXTRACTS: `${API_BASE_URL}/api/extracts`,
  REPORTS: `${API_BASE_URL}/api/reports`,

  // CRM
  CLIENTS: `${API_BASE_URL}/api/clients`,
  CLIENT: (id) => `${API_BASE_URL}/api/clients/${id}`,
  CONTRACTS: `${API_BASE_URL}/api/contracts`,
  CONTRACTORS: `${API_BASE_URL}/api/contractors`,
};
