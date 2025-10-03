class ToastGroup extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = `
      div {
        position: fixed;
        bottom: 1rem;
        right: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        z-index: 1000;
      }
    `;
    shadow.appendChild(style);
    const slot = document.createElement("slot");
    shadow.appendChild(slot);
  }

  add(text) {
    alert(text);
  }
}

customElements.define("s-toast-group", ToastGroup);

class Toast extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });

    const container = document.createElement("div");
    container.classList.add("toast");
    container.innerHTML = `
      <span>${this.textContent}</span>
    `;

    shadow.appendChild(container);

    const dismissEvent = new CustomEvent("dismiss", {
      bubbles: true,
      cancelable: true,
      composed: true,
    });

    setTimeout(() => {
      console.log("Dispatching dismiss event");
      this.dispatchEvent(dismissEvent);
    }, 3000);
  }

  remove() {
    this.parentElement.removeChild(this);
  }
}

customElements.define("s-toast", Toast);
