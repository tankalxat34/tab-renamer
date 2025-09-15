// Слушаем сообщения от popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'updateTitle') {
    document.title = request.title;
    sendResponse({ success: true });
  }
});