function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

class LoadingIndicator extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  show() {
    this.classList.add('active');
    this.setAttribute('aria-hidden', 'false');
    this.animateSpinner();
  }

  hide() {
    this.classList.remove('active');
    this.setAttribute('aria-hidden', 'true');
  }

  animateSpinner() {
    const spinner = this.shadowRoot.querySelector('.loading-spinner');
    if (!spinner) {
      return;
    }

    spinner.style.animation = 'none';
    spinner.offsetHeight;
    spinner.style.animation = 'spin 1s linear infinite';
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          position: fixed;
          inset: 0;
          background: rgba(13, 2, 33, 0.95);
          display: none;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          backdrop-filter: blur(6px);
        }

        :host(.active) {
          display: flex;
        }

        .loading-content {
          text-align: center;
        }

        .loading-spinner {
          width: 80px;
          height: 80px;
          border: 4px solid #1a1a3e;
          border-top: 4px solid #05d9e8;
          border-right: 4px solid #ff2a6d;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 20px;
          box-shadow: 0 0 30px rgba(5, 217, 232, 0.4);
        }

        .loading-text {
          font-family: 'Orbitron', sans-serif;
          font-size: 1rem;
          color: #05d9e8;
          text-shadow: 0 0 10px #05d9e8;
          letter-spacing: 3px;
        }

        .loading-dots::after {
          content: '';
          animation: dots 1.5s steps(4, end) infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes dots {
          0% { content: ''; }
          25% { content: '.'; }
          50% { content: '..'; }
          75% { content: '...'; }
          100% { content: ''; }
        }
      </style>
      <div class="loading-content" role="status" aria-live="polite">
        <div class="loading-spinner"></div>
        <p class="loading-text">LOADING<span class="loading-dots"></span></p>
      </div>
    `;
  }
}

class AppHeader extends HTMLElement {
  static get observedAttributes() {
    return ['title'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  render() {
    const title = escapeHtml(this.getAttribute('title') || 'NOTES//TERMINAL');

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: relative;
          overflow: hidden;
        }

        .header {
          background: linear-gradient(135deg, #0d0221 0%, #150734 50%, #0d0221 100%);
          padding: 40px 20px;
          text-align: center;
          position: relative;
        }

        .header::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(26, 26, 62, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26, 26, 62, 0.5) 1px, transparent 1px);
          background-size: 30px 30px;
          pointer-events: none;
        }

        .scanlines {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0) 50%,
            rgba(0, 0, 0, 0.05) 50%,
            rgba(0, 0, 0, 0.05) 100%
          );
          background-size: 100% 4px;
          pointer-events: none;
        }

        .glow-animation {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center, rgba(255, 42, 109, 0.1) 0%, transparent 70%);
          animation: pulse-glow 4s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }

        h1 {
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(1.5rem, 5vw, 3rem);
          font-weight: 900;
          color: #ff2a6d;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          margin: 0;
          position: relative;
          text-shadow:
            0 0 10px #ff2a6d,
            0 0 20px #ff2a6d,
            0 0 40px #ff2a6d,
            0 0 80px #d300c5;
          animation: title-glow 3s ease-in-out infinite;
        }

        @keyframes title-glow {
          0%, 100% {
            text-shadow:
              0 0 10px #ff2a6d,
              0 0 20px #ff2a6d,
              0 0 40px #ff2a6d,
              0 0 80px #d300c5;
          }
          50% {
            text-shadow:
              0 0 20px #ff2a6d,
              0 0 40px #ff2a6d,
              0 0 60px #ff2a6d,
              0 0 100px #d300c5;
          }
        }

        .subtitle {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.875rem;
          color: #05d9e8;
          margin-top: 10px;
          letter-spacing: 0.2em;
          text-shadow: 0 0 10px #05d9e8;
        }

        .neon-line {
          height: 2px;
          background: linear-gradient(90deg, transparent, #ff2a6d, #05d9e8, #ff2a6d, transparent);
          margin-top: 20px;
          box-shadow: 0 0 10px #ff2a6d, 0 0 20px #05d9e8;
        }
      </style>

      <div class="header">
        <div class="glow-animation"></div>
        <div class="scanlines"></div>
        <h1>${title}</h1>
        <p class="subtitle">// RETRO-FUTURE NOTES SYSTEM</p>
        <div class="neon-line"></div>
      </div>
    `;
  }
}

class NoteForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.setupEventListeners();
  }

  setupEventListeners() {
    const titleInput = this.shadowRoot.querySelector('#title-input');
    const bodyInput = this.shadowRoot.querySelector('#body-input');
    const form = this.shadowRoot.querySelector('form');

    titleInput.addEventListener('input', (event) =>
      this.validateField(event.target, 50)
    );
    bodyInput.addEventListener('input', (event) =>
      this.validateField(event.target, 500)
    );

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.handleSubmit();
    });
  }

  validateField(input, maxLength) {
    const value = input.value.trim();
    const counter = this.shadowRoot.querySelector(`#${input.id}-counter`);
    const counterValue = this.shadowRoot.querySelector(
      `#${input.id}-counter-value`
    );
    const length = value.length;

    counterValue.textContent = `${length}/${maxLength}`;

    if (length === 0) {
      input.classList.remove('valid', 'invalid');
      counter.className = 'counter';
      counterValue.className = '';
    } else if (length >= maxLength * 0.8) {
      input.classList.remove('invalid');
      input.classList.add('valid');
      counter.className = 'counter-warning';
      counterValue.className = 'counter-warning';
    } else {
      input.classList.remove('invalid');
      input.classList.add('valid');
      counter.className = 'counter-normal';
      counterValue.className = 'counter-normal';
    }

    this.updateSubmitButton();
  }

  updateSubmitButton() {
    const titleInput = this.shadowRoot.querySelector('#title-input');
    const bodyInput = this.shadowRoot.querySelector('#body-input');
    const submitButton = this.shadowRoot.querySelector('#submit-btn');

    const titleValid =
      titleInput.value.trim().length > 0 && titleInput.value.length <= 50;
    const bodyValid =
      bodyInput.value.trim().length > 0 && bodyInput.value.length <= 500;

    submitButton.disabled = !(titleValid && bodyValid);
  }

  resetFormState() {
    const titleInput = this.shadowRoot.querySelector('#title-input');
    const bodyInput = this.shadowRoot.querySelector('#body-input');
    const titleCounter = this.shadowRoot.querySelector('#title-input-counter');
    const bodyCounter = this.shadowRoot.querySelector('#body-input-counter');
    const titleCounterValue = this.shadowRoot.querySelector(
      '#title-input-counter-value'
    );
    const bodyCounterValue = this.shadowRoot.querySelector(
      '#body-input-counter-value'
    );

    titleInput.value = '';
    bodyInput.value = '';
    titleInput.classList.remove('valid', 'invalid');
    bodyInput.classList.remove('valid', 'invalid');

    titleCounter.className = 'counter';
    bodyCounter.className = 'counter';
    titleCounterValue.className = '';
    bodyCounterValue.className = '';
    titleCounterValue.textContent = '0/50';
    bodyCounterValue.textContent = '0/500';
    this.updateSubmitButton();
  }

  handleSubmit() {
    const titleInput = this.shadowRoot.querySelector('#title-input');
    const bodyInput = this.shadowRoot.querySelector('#body-input');
    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();

    if (!title || !body || title.length > 50 || body.length > 500) {
      return;
    }

    this.dispatchEvent(
      new CustomEvent('note-added', {
        bubbles: true,
        composed: true,
        detail: { title, body },
      })
    );

    this.resetFormState();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .form-card {
          background: linear-gradient(135deg, #150734 0%, #0d0221 100%);
          border: 2px solid #ff2a6d;
          border-radius: 8px;
          padding: 32px;
          box-shadow: 0 0 20px rgba(255, 42, 109, 0.5), inset 0 0 30px rgba(255, 42, 109, 0.1);
          position: relative;
          overflow: hidden;
        }

        .form-card::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(
            from 0deg,
            transparent,
            rgba(5, 217, 232, 0.1),
            transparent,
            rgba(255, 42, 109, 0.1),
            transparent
          );
          animation: rotate-gradient 10s linear infinite;
        }

        @keyframes rotate-gradient {
          100% { transform: rotate(360deg); }
        }

        .form-content {
          position: relative;
          z-index: 1;
        }

        h2 {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.5rem;
          color: #ff2a6d;
          margin: 0 0 24px;
          text-shadow: 0 0 10px #ff2a6d;
        }

        .form-group {
          margin-bottom: 20px;
        }

        label {
          display: block;
          font-family: 'Orbitron', sans-serif;
          font-size: 0.875rem;
          color: #05d9e8;
          margin-bottom: 8px;
          text-shadow: 0 0 5px #05d9e8;
        }

        input,
        textarea {
          width: 100%;
          background-color: rgba(13, 2, 33, 0.8);
          border: 2px solid #7700ff;
          border-radius: 4px;
          padding: 12px 16px;
          color: #f9f0e3;
          font-family: 'Share Tech Mono', monospace;
          font-size: 1rem;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }

        input:focus,
        textarea:focus {
          outline: none;
          border-color: #05d9e8;
          box-shadow: 0 0 15px #05d9e8, 0 0 30px #05d9e8, inset 0 0 10px rgba(5, 217, 232, 0.3);
        }

        input::placeholder,
        textarea::placeholder {
          color: #b8b8d1;
          opacity: 0.6;
        }

        input.valid,
        textarea.valid {
          border-color: #22c55e;
          box-shadow: 0 0 10px #22c55e;
        }

        textarea {
          min-height: 120px;
          resize: vertical;
        }

        .counter {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.75rem;
          text-align: right;
          margin-top: 4px;
        }

        .counter-normal {
          color: #05d9e8;
          text-shadow: 0 0 5px #05d9e8;
        }

        .counter-warning {
          color: #fbbf24;
          text-shadow: 0 0 5px #fbbf24;
        }

        .btn-neon {
          background: linear-gradient(135deg, #ff2a6d, #d300c5);
          border: none;
          color: #f9f0e3;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          padding: 14px 32px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
          margin-top: 24px;
        }

        .btn-neon:hover:not(:disabled) {
          box-shadow: 0 0 20px #ff2a6d, 0 0 40px #ff2a6d, 0 0 60px #d300c5;
          transform: translateY(-2px);
        }

        .btn-neon:active:not(:disabled) {
          transform: translateY(1px);
        }

        .btn-neon:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          box-shadow: none;
        }
      </style>

      <div class="form-card">
        <div class="form-content">
          <h2>+ NEW NOTE</h2>
          <form>
            <div class="form-group">
              <label for="title-input">TITLE</label>
              <input
                type="text"
                id="title-input"
                placeholder="Enter note title..."
                maxlength="50"
              />
              <div id="title-input-counter" class="counter">
                <span id="title-input-counter-value">0/50</span>
              </div>
            </div>

            <div class="form-group">
              <label for="body-input">CONTENT</label>
              <textarea
                id="body-input"
                placeholder="Write your thoughts..."
                maxlength="500"
              ></textarea>
              <div id="body-input-counter" class="counter">
                <span id="body-input-counter-value">0/500</span>
              </div>
            </div>

            <button type="submit" id="submit-btn" class="btn-neon" disabled>
              ADD NOTE
            </button>
          </form>
        </div>
      </div>
    `;
  }
}

class NoteItem extends HTMLElement {
  static get observedAttributes() {
    return ['note-id', 'note-title', 'note-body', 'note-date', 'note-archived'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.setupEventListeners();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
      this.setupEventListeners();
    }
  }

  setupEventListeners() {
    const archiveButton = this.shadowRoot.querySelector('.btn-archive');
    const deleteButton = this.shadowRoot.querySelector('.btn-delete');

    archiveButton?.addEventListener('click', () => {
      const id = this.getAttribute('note-id');
      const isArchived = this.getAttribute('note-archived') === 'true';

      this.dispatchEvent(
        new CustomEvent('note-archived', {
          bubbles: true,
          composed: true,
          detail: { id, archived: !isArchived },
        })
      );
    });

    deleteButton?.addEventListener('click', () => {
      const id = this.getAttribute('note-id');

      this.dispatchEvent(
        new CustomEvent('note-deleted', {
          bubbles: true,
          composed: true,
          detail: { id },
        })
      );
    });
  }

  render() {
    const title = escapeHtml(this.getAttribute('note-title') || 'Untitled');
    const body = escapeHtml(this.getAttribute('note-body') || '');
    const date = this.getAttribute('note-date') || '';
    const isArchived = this.getAttribute('note-archived') === 'true';
    const formattedDate = date
      ? new Date(date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : '';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .note-card {
          background: linear-gradient(135deg, #150734 0%, #0d0221 100%);
          border: 2px solid #7700ff;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 0 10px rgba(119, 0, 255, 0.5);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .note-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(5, 217, 232, 0.1),
            transparent
          );
          transition: left 0.5s ease;
        }

        .note-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 0 30px #ff2a6d, 0 10px 40px rgba(255, 42, 109, 0.3);
          border-color: #ff2a6d;
        }

        .note-card:hover::before {
          left: 100%;
        }

        :host([note-archived='true']) .note-card {
          opacity: 0.7;
          border-color: #b8b8d1;
        }

        :host([note-archived='true']) .note-card:hover {
          border-color: #05d9e8;
          box-shadow: 0 0 20px #05d9e8;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
          gap: 12px;
        }

        h3 {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.125rem;
          color: #ff2a6d;
          margin: 0;
          text-shadow: 0 0 10px rgba(255, 42, 109, 0.5);
          word-break: break-word;
          line-height: 1.4;
        }

        .archived-badge {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.625rem;
          color: #b8b8d1;
          background: rgba(184, 184, 209, 0.2);
          padding: 4px 8px;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 1px;
          white-space: nowrap;
        }

        .card-body {
          flex: 1;
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.875rem;
          color: #f9f0e3;
          line-height: 1.7;
          margin-bottom: 16px;
          word-break: break-word;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 5;
          -webkit-box-orient: vertical;
          white-space: pre-wrap;
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding-top: 16px;
          margin-top: auto;
          border-top: 1px solid rgba(119, 0, 255, 0.3);
        }

        .date {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.75rem;
          color: #b8b8d1;
          text-shadow: 0 0 5px rgba(184, 184, 209, 0.3);
        }

        .actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .btn {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.75rem;
          padding: 6px 12px;
          border-radius: 4px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .btn-archive {
          background: rgba(5, 217, 232, 0.2);
          color: #05d9e8;
          border: 1px solid #05d9e8;
        }

        .btn-archive:hover {
          background: rgba(5, 217, 232, 0.4);
          box-shadow: 0 0 15px #05d9e8;
        }

        .btn-archive.is-archived {
          background: rgba(34, 197, 94, 0.2);
          color: #22c55e;
          border-color: #22c55e;
        }

        .btn-archive.is-archived:hover {
          background: rgba(34, 197, 94, 0.4);
          box-shadow: 0 0 15px #22c55e;
        }

        .btn-delete {
          background: rgba(211, 0, 197, 0.2);
          color: #d300c5;
          border: 1px solid #d300c5;
        }

        .btn-delete:hover {
          background: rgba(211, 0, 197, 0.4);
          box-shadow: 0 0 15px #d300c5;
        }
      </style>

      <div class="note-card">
        <div class="card-header">
          <h3>${title}</h3>
          ${isArchived ? '<span class="archived-badge">Archived</span>' : ''}
        </div>
        <div class="card-body">${body}</div>
        <div class="card-footer">
          <span class="date">${formattedDate}</span>
          <div class="actions">
            <button class="btn btn-archive ${isArchived ? 'is-archived' : ''}">
              ${isArchived ? 'Restore' : 'Archive'}
            </button>
            <button class="btn btn-delete">Delete</button>
          </div>
        </div>
      </div>
    `;
  }
}

class NoteCounter extends HTMLElement {
  static get observedAttributes() {
    return ['current', 'max'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const current = parseInt(this.getAttribute('current'), 10) || 0;
    const max = parseInt(this.getAttribute('max'), 10) || 100;
    const percentage = (current / max) * 100;

    let className = 'counter-normal';
    if (percentage > 80) {
      className = 'counter-warning';
    }

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.75rem;
        }

        .counter-normal {
          color: #05d9e8;
          text-shadow: 0 0 5px #05d9e8;
        }

        .counter-warning {
          color: #fbbf24;
          text-shadow: 0 0 5px #fbbf24;
        }
      </style>
      <span class="${className}">${current}/${max}</span>
    `;
  }
}

customElements.define('loading-indicator', LoadingIndicator);
customElements.define('app-header', AppHeader);
customElements.define('note-form', NoteForm);
customElements.define('note-item', NoteItem);
customElements.define('note-counter', NoteCounter);

export { LoadingIndicator, AppHeader, NoteForm, NoteItem, NoteCounter };
