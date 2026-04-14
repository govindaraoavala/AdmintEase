const API_BASE_URL = 'http://localhost:8080/api/v1';

export const api = {
  getAuthToken: () => localStorage.getItem('token'),
  
  setAuthToken: (token: string, schoolId: string) => {
    localStorage.setItem('token', token);
    localStorage.setItem('schoolId', schoolId);
  },
  
  clearAuth: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('schoolId');
  },

  getSchoolId: () => localStorage.getItem('schoolId'),

  async request(endpoint: string, options: RequestInit = {}) {
    const token = this.getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((options.headers as any) || {})
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }
      
      return data.data; // Since our wrapper sends { success, message, data }
    } catch (error: any) {
      throw error;
    }
  }
};
