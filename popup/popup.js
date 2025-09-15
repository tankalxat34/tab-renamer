document.addEventListener('DOMContentLoaded', async () => {
  const tabTitleInput = document.getElementById('tabTitleInput');
  const applyBtn = document.getElementById('applyBtn');

  // Получаем активную вкладку
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  // Ключ для хранения — URL вкладки
  const storageKey = `tab_title_${tab.url}`;

  // Загружаем сохранённое название или используем текущее
  chrome.storage.local.get([storageKey], (result) => {
    const savedTitle = result[storageKey];
    tabTitleInput.value = savedTitle || tab.title;
  });

  // Обработчик кнопки "Применить"
  applyBtn.addEventListener('click', applyTitle);

  // Обработчик нажатия Enter
  tabTitleInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      applyTitle();
    }
  });

  // Функция применения заголовка
  function applyTitle() {
    const newTitle = tabTitleInput.value.trim();

    if (!newTitle) return;

    // Сохраняем в storage
    chrome.storage.local.set({ [storageKey]: newTitle }, () => {
      // Отправляем сообщение в content script для изменения заголовка
      chrome.tabs.sendMessage(tab.id, {
        action: 'updateTitle',
        title: newTitle
      }, () => {
        // Закрываем popup
        window.close();
      });
    });
  }
});