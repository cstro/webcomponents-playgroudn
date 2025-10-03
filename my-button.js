class MyButton extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const button = document.getElementById("my-button-template");
    button.textContent = this.textContent;
    shadow.appendChild(button.content);
  }
}

customElements.define("my-button", MyButton);
