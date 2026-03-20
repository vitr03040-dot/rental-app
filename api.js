// API запросы к серверу

const API = {
  baseUrl: 'https://rental-backend.onrender.com/api', // Замените на ваш URL
  
  // GET запрос
  async get(endpoint, params = {}) {
    const token = Auth.getToken();
    const url = new URL(this.baseUrl + endpoint);
    
    Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });
    
    return await response.json();
  },
  
  // POST запрос
  async post(endpoint, data = {}) {
    const token = Auth.getToken();
    
    const response = await fetch(this.baseUrl + endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    
    return await response.json();
  },
  
  // PUT запрос
  async put(endpoint, data = {}) {
    const token = Auth.getToken();
    
    const response = await fetch(this.baseUrl + endpoint, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    
    return await response.json();
  },
  
  // DELETE запрос
  async delete(endpoint) {
    const token = Auth.getToken();
    
    const response = await fetch(this.baseUrl + endpoint, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });
    
    return await response.json();
  },
  
  // Загрузка файла
  async uploadFile(endpoint, file) {
    const token = Auth.getToken();
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch(this.baseUrl + endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });
    
    return await response.json();
  }
};