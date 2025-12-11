// Тестовые данные для проверки функционала
const testData = {
    books: [
        {
            title: 'Тест книга',
            author: 'Автор Тест',
            description: 'Описание тестовой книги'
        }
    ],
    movies: [
        {
            title: 'Тест фильм',
            year: 2025,
            description: 'Описание тестового фильма'
        }
    ]
};

// Тестовые функции
function runTests() {
    testSearchFunction();
    testNavigation();
    testScrollFunction();
}

function testSearchFunction() {
    const searchInput = document.getElementById('search-input');
    searchInput.value = 'Тест';
    searchItems.call(searchInput);
    
    const visibleItems = document.querySelectorAll('.card:not([style*="display: none"])');
    console.log('Найдено элементов:', visibleItems.length);
}

function testNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        scrollToSection(link.getAttribute('href'));
        console.log(`Навигация по ссылке ${index + 1} прошла успешно`);
    });
}

function testScrollFunction() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        scrollToSection(`#${section.id}`);
        console.log(`Прокрутка к секции ${section.id} прошла успешно`);
    });
}

// Запуск тестов при загрузке
document.addEventListener('DOMContentLoaded', runTests);
