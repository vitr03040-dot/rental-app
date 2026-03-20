// Навигация между страницами

const Router = {
    currentPage: 'home',
    
    // Инициализация роутера
    init() {
        // Обработка кнопок нижнего меню
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = e.currentTarget.dataset.page;
                this.navigate(page);
            });
        });
    },
    
    // Переход на страницу
    async navigate(page) {
        // Обновляем активную кнопку
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.page === page);
        });
        
        // Скрываем админ кнопку если не админ
        const adminBtn = document.getElementById('admin-btn');
        if (adminBtn) {
            adminBtn.style.display = Auth.isAdmin() ? 'flex' : 'none';
        }
        
        this.currentPage = page;
        
        // Загружаем контент страницы
        await this.loadPage(page);
    },
    
    // Загрузка контента страницы
    async loadPage(page) {
        const mainContent = document.getElementById('main-content');
        Utils.showLoading(true);
        
        try {
            let html = '';
            
            switch(page) {
                case 'home':
                    html = await this.loadHome();
                    break;
                case 'profile':
                    html = await this.loadProfile();
                    break;                case 'admin':
                    if (Auth.isAdmin()) {
                        html = await this.loadAdmin();
                    } else {
                        html = '<h2>Доступ запрещён</h2>';
                    }
                    break;
                default:
                    html = '<h2>Страница не найдена</h2>';
            }
            
            mainContent.innerHTML = html;
        } catch (error) {
            console.error('Ошибка загрузки страницы:', error);
            mainContent.innerHTML = '<h2>Ошибка загрузки</h2><p>Попробуйте позже</p>';
        }
        
        Utils.showLoading(false);
    },
    
    // Главная страница
    async loadHome() {
        // Загружаем товары с сервера
        const response = await API.get('/products');
        
        if (!response.success) {
            return '<h2>Каталог</h2><p>Загрузка товаров...</p>';
        }
        
        const products = response.products || [];
        
        if (products.length === 0) {
            return `
                <h2>Каталог</h2>
                <p>Товаров пока нет</p>
            `;
        }
        
        let html = '<h2>Каталог</h2><div class="products-grid">';
        
        products.forEach(product => {
            html += `
                <div class="product-card" data-id="${product.id}">
                    <div class="product-image">
                        <img src="${product.images?.[0] || 'assets/images/placeholder.png'}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p class="price">${product.price_per_day} ₽/день</p>
                        <button class="btn btn-rent" data-id="${product.id}">Арендовать</button>                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    },
    
    // Страница профиля
    async loadProfile() {
        const user = Auth.user;
        
        return `
            <h2>Профиль</h2>
            <div class="profile-card">
                <div class="avatar">👤</div>
                <h3>${user?.full_name || 'Пользователь'}</h3>
                <p>@${user?.username || 'нет'}</p>
                <p class="status">Статус: ${user?.verification_status || 'не проверен'}</p>
                
                <button class="btn" onclick="Router.loadDocumentUpload()">Загрузить документы</button>
                <button class="btn btn-secondary" onclick="Auth.logout()">Выйти</button>
            </div>
            
            <h3>Мои аренды</h3>
            <div id="my-rentals">Загрузка...</div>
        `;
    },
    
    // Админ панель
    async loadAdmin() {
        return `
            <h2>Админ-панель</h2>
            <div class="admin-menu">
                <button class="btn" onclick="Router.loadAdminProducts()">Товары</button>
                <button class="btn" onclick="Router.loadAdminUsers()">Пользователи</button>
                <button class="btn" onclick="Router.loadAdminSettings()">Настройки</button>
                <button class="btn" onclick="Router.loadAdminBroadcast()">Рассылка</button>
            </div>
        `;
    },
    
    // Загрузка документов
    loadDocumentUpload() {
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = `
            <h2>Загрузка документов</h2>
            <p>Загрузите фото паспорта и документов для верификации</p>
                        <label class="input-label">
                Паспорт (разворот)
                <input type="file" id="passport-file" accept="image/*">
            </label>
            
            <label class="input-label">
                Селфи с паспортом
                <input type="file" id="selfie-file" accept="image/*">
            </label>
            
            <button class="btn" onclick="Router.submitDocuments()">Отправить</button>
            <button class="btn btn-secondary" onclick="Router.navigate('profile')">Назад</button>
        `;
    },
    
    // Отправка документов
    async submitDocuments() {
        const passportFile = document.getElementById('passport-file').files[0];
        const selfieFile = document.getElementById('selfie-file').files[0];
        
        if (!passportFile || !selfieFile) {
            Utils.showNotification('Выберите оба файла');
            return;
        }
        
        Utils.showLoading(true);
        
        try {
            // Загружаем файлы
            const passportResult = await API.uploadFile('/documents/upload', passportFile);
            const selfieResult = await API.uploadFile('/documents/upload', selfieFile);
            
            if (passportResult.success && selfieResult.success) {
                Utils.showNotification('Документы отправлены на проверку');
                this.navigate('profile');
            } else {
                Utils.showNotification('Ошибка загрузки');
            }
        } catch (error) {
            console.error(error);
            Utils.showNotification('Ошибка сети');
        }
        
        Utils.showLoading(false);
    }
};