export class EventDelegator {
  constructor(selector) {
    this.container = document.querySelector(selector);
    this.handlers = new Map();

    this.container.addEventListener("click", this.handleClick.bind(this));
  }

  handleClick(event) {
    const action = event.target.dataset.action;
    if (!action) return;

    const id = event.target.closest("[data-id]")?.dataset.id;

    if (this.handlers.has(action)) {
      this.handlers.get(action).forEach(fn => fn({ id }));
    }
  }

  on(event, handler) {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, []);
    }
    this.handlers.get(event).push(handler);
  }
}