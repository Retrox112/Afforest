export class IncludeHtml extends HTMLElement {
  static pending = new Set();

  static ready() {
    if (IncludeHtml.pending.size === 0) return Promise.resolve();

    return new Promise(resolve => {
      document.addEventListener('include-html:idle', resolve, { once: true });
    });
  }

  async connectedCallback() {
    const src = this.getAttribute('src');
    IncludeHtml.pending.add(this);

    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(`${res.status} ${src}`);
      this.innerHTML = await res.text();
    } catch (err) {
      console.error('include-html failed:', err);
      return;
    } finally {
      IncludeHtml.pending.delete(this);
      if (IncludeHtml.pending.size === 0) {
        document.dispatchEvent(new CustomEvent('include-html:idle'));
      }
    }

    this.dispatchEvent(new CustomEvent('loaded', { bubbles: true }));
  }
}
customElements.define('include-html', IncludeHtml);