import React from 'react';
import ReactDOM from 'react-dom/client';
import BlockedPage from '@/components/BlockedPage';
import '@/styles/global.css';

async function checkIfBlocked() {
  const response = await chrome.runtime.sendMessage({
    type: 'CHECK_BLOCKED',
    url: window.location.href,
  });

  return response;
}

async function init() {
  const result = await checkIfBlocked();

  if (result.blocked && !result.unlocked) {
    window.stop();

    document.documentElement.innerHTML = '';

    const root = document.createElement('div');
    root.id = 'purrlock-root';
    document.documentElement.appendChild(root);

    const reactRoot = ReactDOM.createRoot(root);
    reactRoot.render(
      <React.StrictMode>
        <BlockedPage siteId={result.siteId!} />
      </React.StrictMode>
    );
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
