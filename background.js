chrome.action.onClicked.addListener(async (tab) => {
  const url = tab.url || '';

  if (!url.match(/\.(md|markdown)$/i)) return;

  try {
    await chrome.scripting.insertCSS({
      target: { tabId: tab.id },
      files: ['styles.css']
    });

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['marked.min.js']
    });

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    });
  } catch (err) {
    console.error('Markdown Lens: Failed to inject scripts', err);
  }
});