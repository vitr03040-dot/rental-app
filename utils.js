// Утилиты для приложения

const Utils = {
  // Получить параметры из URL
  getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return Object.fromEntries(params);
  },
  
  // Показать/скрыть экран загрузки
  showLoading(show) {
    const loading = document.getElementById('loading-screen');
    const app = document.getElementById('app-screen');
    if (show) {
      loading.classList.add('active');
      app.classList.remove('active');
    } else {
      loading.classList.remove('active');
      app.classList.add('active');
    }
  },
  
  // Показать уведомление
  showNotification(message, type = 'info') {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.showAlert(message);
    } else {
      alert(message);
    }
  },
  
  // Подтверждение действия
  async confirmAction(message) {
    if (window.Telegram?.WebApp) {
      return new Promise((resolve) => {
        window.Telegram.WebApp.showConfirm(message, (confirmed) => {
          resolve(confirmed);
        });
      });
    } else {
      return confirm(message);
    }
  },
  
  // Форматирование даты
  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  },
  
  // Генерация уникального ID
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
};