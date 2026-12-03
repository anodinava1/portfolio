// Получаем кнопку для связи
const contactButton = document.querySelector('.contact-button');

// Обрабатываем нажатие на кнопку
if (contactButton) {
    contactButton.addEventListener('click', function() {
        alert('Спасибо за интерес к моему портфолио!');
    });
}
