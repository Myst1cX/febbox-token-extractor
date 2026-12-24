// Support both Firefox (browser.*) and Chrome (chrome.*)
const api = typeof browser !== 'undefined' ? browser : chrome;

const output = document.getElementById('cookieOutput');
const copyBtn = document.getElementById('copyBtn');
const statusBox = document.getElementById('status');

const DOMAINS = ['febcloud.com', 'febbox.com'];

async function getCookies(filter) {
  const lists = await Promise.all(DOMAINS.map(domain => api.cookies.getAll({ ...filter, domain })));
  return lists.flat();
}

// Read from the same cookie store as the active tab, so private windows and
// Firefox containers don't silently fall back to the default profile.
async function activeStoreId() {
  const [tab] = await api.tabs.query({ active: true, currentWindow: true });
  if (!tab) return undefined;
  if (tab.cookieStoreId) return tab.cookieStoreId; // Firefox
  const stores = await api.cookies.getAllCookieStores(); // Chrome
  return stores.find(s => s.tabIds.includes(tab.id))?.id;
}

// Returns the token payload, or {} if it can't be decoded.
function decode(token) {
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(part));
  } catch {
    return {};
  }
}

const day = secs => new Date(secs * 1000).toLocaleString();

document.getElementById('getCookies').addEventListener('click', async () => {
  output.value = '';
  statusBox.textContent = '';
  try {
    const query = { name: 'ui' };
    const storeId = await activeStoreId();
    if (storeId) query.storeId = storeId;

    const now = Date.now() / 1000;
    const found = (await getCookies(query))
      .filter(c => c.value.includes('ey'))
      .map(c => ({ ...c, data: decode(c.value) }))
      .map(c => ({ ...c, expired: c.data.exp < now }));

    // Unexpired first, then newest issue date.
    found.sort((a, b) => a.expired - b.expired || (b.data.iat || 0) - (a.data.iat || 0));

    const best = found[0];
    if (!best) {
      const all = {};
      if (storeId) all.storeId = storeId;
      const names = (await getCookies(all)).map(c => c.name);
      statusBox.textContent = 'Token not found. Log in to FebCloud in this tab, reload, and try again.\n' +
        `Cookies seen: ${names.join(', ') || 'none'}`;
      return;
    }

    output.value = best.value;
    output.select();

    const lines = [`From: ${best.domain}${best.path}`];
    if (best.data.iat) lines.push(`Issued: ${day(best.data.iat)}`);
    if (best.data.exp) lines.push(`${best.expired ? 'EXPIRED' : 'Expires'}: ${day(best.data.exp)}`);
    if (found.length > 1) lines.push(`Warning: ${found.length} "ui" cookies found.`);
    statusBox.textContent = lines.join('\n');
  } catch (err) {
    console.error('Error fetching cookies:', err);
    statusBox.textContent = 'Error: ' + err.message;
  }
});

copyBtn.addEventListener('click', () => {
  if (!output.value) return;
  navigator.clipboard.writeText(output.value).then(() => {
    copyBtn.textContent = 'Copied!';
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1500);
  });
});

document.getElementById('deleteBtn').addEventListener('click', async () => {
  try {
    const query = { name: 'ui' };
    const storeId = await activeStoreId();
    if (storeId) query.storeId = storeId;

    let removed = 0;
    for (const c of await getCookies(query)) {
      const url = `https://${c.domain.replace(/^\./, '')}${c.path}`;
      const details = { url, name: c.name };
      if (c.storeId) details.storeId = c.storeId;
      if (await api.cookies.remove(details)) removed++;
    }

    const left = (await getCookies(query)).length;
    output.value = '';
    statusBox.textContent = `Deleted: ${removed}. Still present: ${left}.`;
  } catch (err) {
    statusBox.textContent = 'Error: ' + err.message;
  }
});
