import { EventDelegator } from "../delegate/EventDelegator.js";

export class TodoList {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.items = new Map();
    this.id = 0;

    this.delegator = new EventDelegator(`#${containerId}`);

    this.delegator.on("delete", ({ id }) => {
      this.deleteItem(id);
    });
  }

  addItem(text) {
    const id = `todo-${++this.id}`;

    this.items.set(id, { id, text });

    const div = document.createElement("div");
    div.dataset.id = id;

    div.innerHTML = `
      <span>${text}</span>
      <button data-action="delete">Delete</button>
    `;

    this.container.appendChild(div);
  }

  deleteItem(id) {
    this.items.delete(id);
    document.querySelector(`[data-id="${id}"]`).remove();
  }

  generateItems(count = 1000) {
    for (let i = 1; i <= count; i++) {
      this.addItem(`Task ${i}`);
    }
  }
}