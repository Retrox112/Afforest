export class IncludeHtml extends HTMLElement {
  async connectedCallback() {
    const src = this.getAttribute('src');
    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(`${res.status} ${src}`);
      this.innerHTML = await res.text();
    } catch (err) {
      console.error('include-html failed:', err);
      return;
    }

    this.dispatchEvent(new CustomEvent('loaded', { bubbles: true }));
  }
}
customElements.define('include-html', IncludeHtml);