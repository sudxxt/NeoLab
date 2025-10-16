document.addEventListener('DOMContentLoaded', () => {
    // Пример: динамическое обновление имени студента
    const studentNameElement = document.getElementById('studentName');
    studentNameElement.textContent = "Алексей Иванов";

    // Пример: Изменение аватара по клику
    const avatarElement = document.getElementById('studentAvatar');
    avatarElement.addEventListener('click', () => {
        avatarElement.src = "new-avatar.png";  // Замените на другой файл изображения
    });
});