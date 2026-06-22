const btn = document.getElementById('toggle');

function updateButton(enabled) {
  btn.textContent = enabled ? 'Disable RTL' : 'Enable RTL';
  btn.classList.toggle('active', enabled);
}

chrome.storage.sync.get({ rtlEnabled: false }, ({ rtlEnabled }) => {
  updateButton(rtlEnabled);
});

btn.addEventListener('click', () => {
  chrome.storage.sync.get({ rtlEnabled: false }, ({ rtlEnabled }) => {
    const next = !rtlEnabled;
    chrome.storage.sync.set({ rtlEnabled: next });
    updateButton(next);
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      if (tab) chrome.tabs.sendMessage(tab.id, { type: 'toggle', enabled: next });
    });
  });
});
