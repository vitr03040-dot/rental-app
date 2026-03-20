// Точка входа приложения

document.addEventListener('DOMContentLoaded', async () => {
  console.log('Приложение запускается...');
  
  // Инициализация авторизации
  await Auth.init();
  
  // Инициализация роутера
  Router.init();
  
  // Переход на главную
  await Router.navigate('home');
  
  console.log('Приложение готово');
});