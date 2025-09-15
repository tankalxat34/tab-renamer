// content.js — автоматически восстанавливает сохранённый заголовок при загрузке страницы

// Функция для получения сохранённого заголовка
function restoreTitle() {
  // Получаем URL текущей страницы
  const url = window.location.href;

  // Формируем ключ для хранилища
  const storageKey = `tab_title_${url}`;

  // Запрашиваем у background-скрипта (или через chrome.storage) сохранённое значение
  chrome.storage.local.get([storageKey], (result) => {
    const savedTitle = result[storageKey];
    if (savedTitle && savedTitle !== document.title) {
      document.title = savedTitle;
      console.log(`[Tab Renamer] Заголовок восстановлен: "${savedTitle}"`);
    }
  });
}

// Восстанавливаем заголовок при загрузке страницы
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', restoreTitle);
} else {
  restoreTitle();
}

// Также слушаем сообщения от popup для немедленного обновления
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'updateTitle') {
    document.title = request.title;
    console.log(`[Tab Renamer] Заголовок изменён на: "${request.title}"`);
    sendResponse({ success: true });
  }
});