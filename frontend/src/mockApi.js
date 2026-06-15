// Mock API for demonstration when backend is unavailable
const mockUrls = [
  { id: 1, originalUrl: 'https://google.com', shortCode: 'goog12', clickCount: 15, createdAt: new Date().toISOString() },
  { id: 2, originalUrl: 'https://github.com', shortCode: 'gitHub', clickCount: 42, createdAt: new Date().toISOString() }
];

const mockVisits = [
  { id: 1, timestamp: new Date().toISOString(), ipAddress: '127.0.0.1', browser: 'Chrome', deviceType: 'Desktop' },
  { id: 2, timestamp: new Date(Date.now() - 3600000).toISOString(), ipAddress: '192.168.1.1', browser: 'Firefox', deviceType: 'Mobile' }
];

const mockApi = {
  post: async (path, data) => {
    console.log('MOCK POST', path, data);
    if (path === '/api/auth/signin') {
      return { data: { token: 'mock-jwt-token', id: 1, email: data.email || 'user@example.com', name: 'Demo User' } };
    }
    if (path === '/api/auth/signup') {
      return { data: { token: 'mock-jwt-token', id: 1, email: data.email, name: data.name } };
    }
    if (path === '/api/urls/shorten') {
      const newUrl = {
        id: Date.now(),
        originalUrl: data.originalUrl,
        shortCode: data.customAlias || Math.random().toString(36).substring(2, 8),
        clickCount: 0,
        createdAt: new Date().toISOString()
      };
      mockUrls.push(newUrl);
      return { data: newUrl };
    }
    return { data: {} };
  },
  get: async (path) => {
    console.log('MOCK GET', path);
    if (path === '/api/urls/my-urls') return { data: mockUrls };
    if (path.startsWith('/api/analytics/')) return { data: mockVisits };
    return { data: {} };
  },
  delete: async (path) => {
    console.log('MOCK DELETE', path);
    return { data: { message: 'Deleted' } };
  },
  // Dummy interceptors for compatibility
  interceptors: {
    request: { use: () => {} },
    response: { use: () => {} }
  }
};

export default mockApi;
