// Exercises the actual embedded scripts with a small browser-API test double.
// Layout, real controls, persistence, and downloads are also checked in a browser.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1]);

function boot({ stored, systemDark = false, blockedStorage = false, clipboard = 'success', nativeDialog = true } = {}) {
  const elements = new Map();
  const timers = [];
  const downloads = [];
  let saved = stored;
  let copied;
  let blob;
  let revoked = false;
  let prompt;
  function element(id) {
    if (!elements.has(id)) elements.set(id, {
      attributes: {}, textContent: '', listeners: {},
      classList: { add() {}, remove() {} },
      setAttribute(name, value) { this.attributes[name] = value; },
      addEventListener(type, fn) { this.listeners[type] = fn; },
      select() { this.selected = true; },
      showModal: nativeDialog ? function () { this.open = true; } : undefined
    });
    return elements.get(id);
  }
  const document = {
    documentElement: { dataset: {} }, getElementById: element,
    createElement() { return { click() { downloads.push({ href: this.href, name: this.download }); }, remove() {} }; },
    body: { append() {} }
  };
  const context = vm.createContext({
    document, Blob,
    window: { matchMedia: () => ({ matches: systemDark }), prompt: (...args) => { prompt = args; } },
    localStorage: {
      getItem() { if (blockedStorage) throw new Error('Storage disabled'); return saved; },
      setItem(_key, value) { if (blockedStorage) throw new Error('Storage disabled'); saved = value; }
    },
    navigator: clipboard === 'unavailable' ? {} : { clipboard: { async writeText(value) {
      if (clipboard === 'denied') throw new Error('NotAllowedError');
      copied = value;
    } } },
    URL: { createObjectURL(value) { blob = value; return 'blob:test-contact'; }, revokeObjectURL() { revoked = true; } },
    setTimeout(fn) { timers.push(fn); return timers.length; }, clearTimeout() {}
  });
  scripts.forEach(script => vm.runInContext(script, context));
  return {
    document, element, context, downloads,
    click: id => element(id).listeners.click(),
    get saved() { return saved; }, get copied() { return copied; }, get blob() { return blob; },
    get revoked() { return revoked; }, get prompt() { return prompt; },
    runTimers() { timers.forEach(fn => fn()); }
  };
}

test('first visit follows system dark preference', () => {
  assert.equal(boot({ systemDark: true }).document.documentElement.dataset.theme, 'dark');
});
test('saved light preference overrides system dark preference', () => {
  assert.equal(boot({ stored: 'light', systemDark: true }).document.documentElement.dataset.theme, 'light');
});
test('invalid saved preference falls back to system preference', () => {
  assert.equal(boot({ stored: 'invalid', systemDark: false }).document.documentElement.dataset.theme, 'light');
});
test('theme works when storage reads and writes throw', () => {
  const app = boot({ blockedStorage: true });
  app.click('theme-toggle');
  assert.equal(app.document.documentElement.dataset.theme, 'dark');
  assert.equal(app.element('theme-toggle').attributes['aria-pressed'], 'true');
  assert.equal(app.element('theme-toggle').attributes['aria-label'], 'Switch to light mode');
  assert.equal(app.element('theme-label').textContent, 'Dark mode');
});
test('two toggles restore light mode and persist it', () => {
  const app = boot();
  app.click('theme-toggle'); app.click('theme-toggle');
  assert.equal(app.saved, 'light');
  assert.equal(app.element('theme-toggle').attributes['aria-pressed'], 'false');
});
test('copy passes the actual contact email to the Clipboard API', async () => {
  const app = boot(); await app.click('copy-email');
  assert.equal(app.copied, 'rajuchaswik@gmail.com');
  assert.equal(app.element('notification').textContent, 'Email copied: rajuchaswik@gmail.com');
});
for (const clipboard of ['denied', 'unavailable']) {
  test(`clipboard ${clipboard} opens manual-copy dialog and selects email`, async () => {
    const app = boot({ clipboard }); await app.click('copy-email');
    assert.equal(app.element('email-dialog').open, true);
    assert.equal(app.element('email-address').selected, true);
  });
}
test('older browsers get a manual-copy prompt when dialog is unavailable', async () => {
  const app = boot({ clipboard: 'unavailable', nativeDialog: false }); await app.click('copy-email');
  assert.equal(app.prompt[1], 'rajuchaswik@gmail.com');
});
test('contact download has correct name, vCard content, CRLF and cleanup', async () => {
  const app = boot(); app.click('save-contact');
  assert.equal(app.downloads[0].name, 'rohith-kumar-dhamagatla.vcf');
  const card = await app.blob.text();
  assert.ok(card.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n'));
  assert.ok(card.endsWith('END:VCARD\r\n'));
  assert.ok(card.includes('FN:Rohith Kumar Dhamagatla\r\n'));
  assert.ok(card.includes('EMAIL;TYPE=INTERNET:rajuchaswik@gmail.com\r\n'));
  assert.ok(card.includes('ADR;TYPE=WORK:;;;Bengaluru;Karnataka;;India\r\n'));
  assert.equal(app.blob.type, 'text/vcard;charset=utf-8');
  assert.equal(app.revoked, false); app.runTimers(); assert.equal(app.revoked, true);
});
test('vCard values escape separators, newlines and backslashes', () => {
  const app = boot();
  assert.equal(vm.runInContext("escapeVCard('A,B;C\\nD\\\\E')", app.context), 'A\\,B\\;C\\nD\\\\E');
});
test('document has three skills and no remote script/style/image dependencies', () => {
  assert.deepEqual([...html.matchAll(/<li>(.*?)<\/li>/g)].map(match => match[1]), ['Python', 'FastAPI', 'React']);
  assert.equal(/<(?:script|link|img)\b[^>]*(?:src|href)=["']https?:/i.test(html), false);
});
