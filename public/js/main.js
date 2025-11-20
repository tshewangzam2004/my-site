// public/js/main.js (ES module style)
async function fetchServerMessage() {
  const resEl = document.getElementById('result');
  resEl.textContent = 'Fetching...';

  try {
    const resp = await fetch('/api/hello');
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    resEl.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    resEl.textContent = 'Error fetching: ' + err.message;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('fetchBtn');
  btn.addEventListener('click', fetchServerMessage);
});
