chrome.action.onClicked.addListener(async (tab: chrome.tabs.Tab) => {
  if (tab.id !== undefined) {
    await chrome.sidePanel.open({ tabId: tab.id });
  }
});
