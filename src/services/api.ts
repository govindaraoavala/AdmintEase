// Auth helpers only — HTTP requests are handled by axiosInstance + React Query
export const api = {
  getAuthToken: () => localStorage.getItem('token'),

  setAuthToken: (token: string, schoolId: string, role?: string) => {
    localStorage.setItem('token', token);
    localStorage.setItem('schoolId', schoolId);
    if (role) localStorage.setItem('role', role);
  },

  clearAuth: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('schoolId');
    localStorage.removeItem('role');
  },

  getSchoolId: () => localStorage.getItem('schoolId'),

  getRole: () => localStorage.getItem('role') || 'ADMIN',
};
