const defaults = { email: 'Email', subscribe: 'Subscribe', allComponents: 'All components', components: 'Components', incidents: 'Incidents', maintenance: 'Maintenance', records: 'Operational records',
  confirm: 'Confirm subscription', save: 'Save preferences', unsubscribe: 'Unsubscribe', push: 'Browser notifications', checkInbox: 'Check your inbox to confirm.', saved: 'Preferences saved.', unsubscribed: 'You have unsubscribed.', loading: 'Loading…', retry: 'Try again.', selectComponent: 'Choose at least one component.', pushUnavailable: 'Browser notifications are unavailable here.', unavailable: 'Subscriptions are unavailable.', preview: 'Preview saved. No email was sent.' };
const kinds = { experiment: 'Experiments', 'release-note': 'Release notes', changelog: 'Changelog', roadmap: 'Roadmap', 'eval-report': 'Eval reports', 'agent-run': 'Agent runs', decision: 'Decisions', 'research-note': 'Research notes' };
// Management survives modal recreation for this page only, scoped to its backend.
// Never persist these bearer tokens in URLs or browser storage.
const managementTokens = new Map();
export class CStateSubscriber extends (globalThis.HTMLElement || class {}) {
  get token() { return managementTokens.get(this.backend.href) || null; }
  set token(value) { if (value) managementTokens.set(this.backend.href, value); else managementTokens.delete(this.backend.href); }
  connectedCallback() {
    if (this.shadowRoot) return;
    this.labels = { ...defaults, ...JSON.parse(this.getAttribute('labels') || '{}') };
    this.systems = JSON.parse(this.getAttribute('systems') || '[]');
    this.kinds = { ...kinds, ...JSON.parse(this.getAttribute('record-labels') || '{}') };
    this.backend = new URL(this.getAttribute('backend'), document.baseURI);
    if (!['http:', 'https:'].includes(this.backend.protocol)) return;
    this.root = this.attachShadow({ mode: 'open' });
    this.root.innerHTML = `<style>
      :host{display:block;color:#172030;font:inherit;color-scheme:light dark}*{box-sizing:border-box}form{display:grid;gap:18px}label,legend{font-size:14px;font-weight:600}label{display:grid;gap:7px}fieldset{border:0;padding:0;margin:0;display:grid;gap:10px}legend{padding:0;margin-bottom:10px}input,button{font:inherit}input[type=email]{width:100%;padding:12px;border:1px solid #8390a3;border-radius:8px;background:#fff;color:inherit}input[type=checkbox]{width:18px;height:18px;accent-color:#2850bd;margin:0}.check{display:flex;align-items:center;gap:9px;min-height:28px;font-weight:400}.checks{display:grid;gap:8px}details{border-top:1px solid #c7d0de;padding-top:14px}summary{cursor:pointer;font-size:14px;font-weight:600;min-height:28px}details .checks{padding-top:12px}button{min-height:44px;padding:10px 15px;border:1px solid #8b98ac;border-radius:8px;cursor:pointer;background:transparent;color:inherit;font-weight:600}.primary{background:#2850bd;border-color:#2850bd;color:#fff}.actions{display:flex;gap:10px;flex-wrap:wrap}.actions>*{flex:1}button:hover{filter:brightness(.94)}button:disabled{cursor:wait;opacity:.65}:focus-visible{outline:3px solid #658be8;outline-offset:3px}.status{font-size:14px;line-height:1.5;margin:14px 0 0}.status:empty{display:none}.error{color:#b32332}[hidden]{display:none!important}@media(prefers-color-scheme:dark){:host{color:#f2f5fa}input[type=email]{background:#151e2c;border-color:#68788f}details{border-color:#526178}.primary{background:#355bbc;border-color:#355bbc}.error{color:#ffacb5}}@media(max-width:480px){.actions{flex-direction:column}}
    </style><div id="content"></div><p class="status" role="status" aria-live="polite"></p>`;
    this.content = this.root.querySelector('#content'); this.status = this.root.querySelector('[role=status]');
    const fragment = new URLSearchParams(location.hash.slice(1)), token = fragment.get('cstate-subscription');
    if (token) { this.token = token; history.replaceState(null, '', location.pathname + location.search); }
    this.show(this.labels.loading);
    this.initialize().catch(error => this.show(`${error.message} ${this.labels.retry}`, true));
  }
  disconnectedCallback() { this.controller?.abort(); }
  show(text, error = false) { this.status.textContent = text; this.status.classList.toggle('error', error); }
  element(tag, text, attributes = {}) { const el = document.createElement(tag); if (text) el.textContent = text; for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value); return el; }
  async request(route, input) {
    this.controller?.abort(); this.controller = new AbortController(); const timer = setTimeout(() => this.controller.abort(), 10000);
    try {
      const response = await fetch(new URL(`v1/${route}`, this.backend.href.replace(/\/?$/, '/')), { method: input ? 'POST' : 'GET', mode: 'cors', credentials: 'omit', signal: this.controller.signal,
        headers: input ? { 'Content-Type': 'application/json' } : {}, body: input ? JSON.stringify(input) : undefined });
      const result = await response.json(); if (!response.ok) throw new Error(result.error || this.labels.retry); return result;
    } finally { clearTimeout(timer); }
  }
  async initialize() {
    const result = await this.request('public/capabilities'); this.capabilities = result.subscriptions;
    if (!this.capabilities.enabled || !this.capabilities.email && !this.capabilities.push) throw new Error(this.labels.unavailable);
    if (this.token) { const data = await this.request('subscriptions/manage', { action: 'get', token: this.token }); this.renderManage(data); }
    else this.renderSignup();
    if (!this.status.textContent || this.status.textContent === this.labels.loading) this.show('');
  }
  check(name, text, checked = false, value) {
    const label = this.element('label', null, { class: 'check' }), input = this.element('input', null, { type: 'checkbox', name, ...(value ? { value } : {}) }); input.checked = checked;
    label.append(input, document.createTextNode(text)); return label;
  }
  fields(selected = { components: [], events: ['incident', 'maintenance'], recordTypes: [] }) {
    const root = this.element('div', null, { class: 'checks' }), components = this.element('fieldset'), legend = this.element('legend', this.labels.components);
    const all = this.check('all', this.labels.allComponents, !selected.components.length), list = this.element('div', null, { class: 'checks' });
    for (const system of this.systems) list.append(this.check('component', system, selected.components.includes(system), system));
    list.hidden = all.querySelector('input').checked;
    all.querySelector('input').addEventListener('change', event => { list.hidden = event.target.checked; });
    components.append(legend, all, list); if (this.systems.length) root.append(components);
    root.append(this.check('event', this.labels.incidents, selected.events.includes('incident'), 'incident'), this.check('event', this.labels.maintenance, selected.events.includes('maintenance'), 'maintenance'));
    const records = this.element('details'), recordList = this.element('div', null, { class: 'checks' }); records.append(this.element('summary', this.labels.records));
    for (const [key, name] of Object.entries(this.kinds)) recordList.append(this.check('record', name, selected.recordTypes.includes(key), key));
    records.append(recordList); root.append(records); return root;
  }
  selection(form) {
    const values = name => [...form.querySelectorAll(`input[name=${name}]:checked`)].map(input => input.value);
    const components = form.querySelector('[name=all]')?.checked || !this.systems.length ? [] : values('component');
    if (this.systems.length && !form.querySelector('[name=all]').checked && !components.length) throw new Error(this.labels.selectComponent);
    return { components, events: values('event'), recordTypes: values('record') };
  }
  async busy(button, action) { button.disabled = true; try { await action(); } catch (error) { this.show(error.message, true); } finally { button.disabled = false; } }
  renderSignup() {
    this.content.replaceChildren(); const form = this.element('form'), email = this.element('label', this.labels.email), input = this.element('input', null, { name: 'email', type: 'email', autocomplete: 'email', required: '', maxlength: '254' }); email.append(input);
    if (this.capabilities.email) form.append(email); form.append(this.fields()); const actions = this.element('div', null, { class: 'actions' }), submit = this.element('button', this.labels.subscribe, { class: 'primary', type: 'submit' });
    if (this.capabilities.email) actions.append(submit);
    if (this.capabilities.push && 'serviceWorker' in navigator && 'PushManager' in window && window.isSecureContext) {
      const push = this.element('button', this.labels.push, { type: 'button' }); actions.append(push);
      push.addEventListener('click', () => this.busy(push, async () => {
        const selected = this.selection(form);
        if (await Notification.requestPermission() !== 'granted') throw new Error(this.labels.pushUnavailable);
        await navigator.serviceWorker.register(this.getAttribute('worker'));
        const registration = await navigator.serviceWorker.ready;
        const padding = '='.repeat((4 - this.capabilities.vapidPublicKey.length % 4) % 4), bytes = atob((this.capabilities.vapidPublicKey + padding).replace(/-/g, '+').replace(/_/g, '/'));
        const subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(bytes, c => c.charCodeAt(0)) });
        const data = await this.request('subscriptions/push', { subscription: subscription.toJSON(), preferences: selected }); this.token = data.token;
        this.renderManage({ subscriber: data.subscriber, confirmationRequired: false }); this.show(this.labels.saved);
      }));
    }
    form.append(actions); this.content.append(form);
    form.addEventListener('submit', event => { event.preventDefault(); if (!form.reportValidity()) return; this.busy(submit, async () => {
      await this.request('subscriptions', { email: input.value.trim(), preferences: this.selection(form) }); this.show(this.capabilities.dryRun ? this.labels.preview : this.labels.checkInbox);
    }); });
  }
  renderManage(data) {
    this.content.replaceChildren();
    if (data.subscriber.status === 'unsubscribed') { this.show(this.labels.unsubscribed); return; }
    if (data.confirmationRequired) {
      const button = this.element('button', this.labels.confirm, { type: 'button', class: 'primary' }); this.content.append(button);
      button.addEventListener('click', () => this.busy(button, async () => { const confirmed = await this.request('subscriptions/manage', { action: 'confirm', token: this.token }); this.token = confirmed.token; this.renderManage({ ...confirmed, confirmationRequired: false }); this.show(this.labels.saved); })); return;
    }
    const form = this.element('form'); form.append(this.fields(data.subscriber.preferences));
    const actions = this.element('div', null, { class: 'actions' }), save = this.element('button', this.labels.save, { type: 'submit', class: 'primary' }), unsubscribe = this.element('button', this.labels.unsubscribe, { type: 'button' }); actions.append(save, unsubscribe); form.append(actions); this.content.append(form);
    form.addEventListener('submit', event => { event.preventDefault(); this.busy(save, async () => { const result = await this.request('subscriptions/manage', { action: 'update', token: this.token, preferences: this.selection(form) }); this.token = result.token; this.show(this.labels.saved); }); });
    unsubscribe.addEventListener('click', () => this.busy(unsubscribe, async () => { await this.request('subscriptions/manage', { action: 'unsubscribe', token: this.token }); this.token = null; this.content.replaceChildren(); this.show(this.labels.unsubscribed); }));
  }
}
if (globalThis.customElements && !customElements.get('cstate-subscribe')) customElements.define('cstate-subscribe', CStateSubscriber);
if (globalThis.document) {
  const manage = () => { if (new URLSearchParams(location.hash.slice(1)).has('cstate-subscription')) document.querySelector('button[data-option="subscriptions"]')?.click(); };
  if (document.readyState !== 'complete') document.addEventListener('DOMContentLoaded', manage); else manage();
  window.addEventListener('hashchange', manage);
}
