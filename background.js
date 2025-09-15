// Восстанавливаем сохранённый заголовок при обновлении или создании вкладки
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // Ждём, пока вкладка загрузится полностью
  if (changeInfo.status === 'complete' && tab.url) {
    const storageKey = `tab_title_${tab.url}`;

    chrome.storage.local.get([storageKey], (result) => {
      const savedTitle = result[storageKey];
      if (savedTitle) {
        // Отправляем сообщение на вкладку для обновления document.title
        chrome.tabs.sendMessage(tabId, {
          action: 'updateTitle',
          title: savedTitle
        }, () => {
          // Игнорируем ошибки, если на странице нет content script
        });
      }
    });
  }
});