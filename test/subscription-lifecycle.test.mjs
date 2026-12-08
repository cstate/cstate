import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.HTMLElement = class {
  getAttribute(name) { return this.attributes[name] ?? null; }
  attachShadow() {
    const status = { textContent: '', classList: { toggle() {} } };
    return this.shadowRoot = { innerHTML: '', querySelector: selector => selector === '#content' ? {} : status };
  }
};
globalThis.customElements = { get: () => true };
const { CStateSubscriber } = await import('../static/cstate-subscribe.mjs');

test('modal recreation retains scoped management and rotated push tokens only for this page', async () => {
  const original = { document: globalThis.document, location: globalThis.location, history: globalThis.history };
  try {
    globalThis.document = { baseURI: 'https://status.example.test/' };
    globalThis.location = { hash: '#cstate-subscription=fixture-initial', pathname: '/', search: '' };
    globalThis.history = { replaceState() { location.hash = ''; } };
    const open = async backend => {
      const element = new CStateSubscriber();
      element.attributes = { backend, systems: '[]' };
      element.initialize = async function () { this.mode = this.token ? 'manage' : 'signup'; };
      element.connectedCallback();
      await Promise.resolve();
      return element;
    };
    const first = await open('https://monitor.example.test/');
    assert.equal(first.mode, 'manage'); assert.equal(location.hash, '');
    first.disconnectedCallback();
    const reopened = await open('https://monitor.example.test/');
    assert.equal(reopened.mode, 'manage'); assert.equal(reopened.token, 'fixture-initial');
    reopened.token = 'fixture-confirmed-or-push-token';
    assert.equal((await open('https://monitor.example.test/')).token, 'fixture-confirmed-or-push-token');
    const other = await open('https://other-monitor.example.test/');
    assert.equal(other.mode, 'signup'); assert.equal(other.token, null);
    reopened.token = null;
    assert.equal((await open('https://monitor.example.test/')).mode, 'signup');
  } finally { Object.assign(globalThis, original); }
});
