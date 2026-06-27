const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const request = async (path, options = {}) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && token) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.dispatchEvent(new Event('auth:unauthorized'));
    }
    throw new Error(data.message || 'Request failed.');
  }
  return data;
};

export const authApi = {
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (values) => request('/auth/register', { method: 'POST', body: JSON.stringify(values) }),
};

export const employeeApi = {
  list: (params = {}) => {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, value]) => value !== '' && value !== undefined),
    );
    return request(`/employees?${query}`);
  },
  get: (id) => request(`/employees/${id}`),
  create: (values) => request('/employees', { method: 'POST', body: JSON.stringify(values) }),
  update: (id, values) => request(`/employees/${id}`, { method: 'PUT', body: JSON.stringify(values) }),
  remove: (id) => request(`/employees/${id}`, { method: 'DELETE' }),
};
