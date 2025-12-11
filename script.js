// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Обработка поиска
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', searchItems);
    
    // Обработка навигации
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            scrollToSection(link.getAttribute('href'));
        });
    });
});

// Функция прокрутки к секции
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Функция поиска по сайту
function searchItems() {
    const query = this.value.toLowerCase();
    const items = document.querySelectorAll('.card');
    
    items.forEach(item => {
        const title = item.querySelector('.title').innerText.toLowerCase();
        const description = item.querySelector('.description').innerText.toLowerCase();
        
        if (title.includes(query) || description.includes(query)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Дополнительные функции
function loadData() {
    // Здесь можно добавить код для загрузки данных из data.json
}

function updateUI() {
    // Здесь можно добавить код для обновления интерфейса
}
// Функция для открытия модального окна с видео
function openVideoModal(videoUrl) {
    // Создаем элементы модального окна
    const modal = document.createElement('div');
    modal.classList.add('modal');
    
    const modalContent = document.createElement('div');
    modalContent.classList.add('modal-content');
    
    const videoElement = document.createElement('video');
    videoElement.controls = true;
    videoElement.autoplay = true;
    
    const source = document.createElement('source');
    source.src = videoUrl;
    source.type = 'video/mp4';
    
    // Добавляем элементы в DOM
    videoElement.appendChild(source);
    modalContent.appendChild(videoElement);
    modal.appendChild(modalContent);
    
    // Добавляем модальное окно на страницу
    document.body.appendChild(modal);
    
    // Добавляем кнопку закрытия
    const closeButton = document.createElement('button');
    closeButton.classList.add('modal-close');
    closeButton.innerText = 'Закрыть';
    closeButton.addEventListener('click', () => {
        modal.remove();
    });
    
    modalContent.appendChild(closeButton);
    
    // Обработка нажатия Esc
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.remove();
        }
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Получаем все карточки с фильмами
    const movieCards = document.querySelectorAll('.card.movie');
    
    // Добавляем обработчики кликов
    movieCards.forEach(card => {
        const image = card.querySelector('img');
        
        // При клике на изображение открываем модальное окно
        image.addEventListener('click', () => {
            // Здесь нужно добавить логику получения URL видео
            // Для примера используем статический URL
            const videoUrl = `https://example.com/video/${card.querySelector('.title').innerText}.mp4`;
            openVideoModal(videoUrl);
        });
    });
});
// Функция для плавной прокрутки к секции
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Инициализация навигации
document.addEventListener('DOMContentLoaded', () => {
    // Получаем все навигационные ссылки
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Добавляем обработчики кликов
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Отменяем стандартное поведение
            scrollToSection(link.getAttribute('href')); // Прокручиваем к секции
        });
    });
});
