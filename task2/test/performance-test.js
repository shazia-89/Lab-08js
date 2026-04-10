function testIndividualListeners(containerId, itemCount) {
  const container = document.getElementById(containerId);

  const start = performance.now();

  for (let i = 1; i <= itemCount; i++) {
    const item = container.querySelector(`[data-id="todo-${i}"]`);

    if (item) {
      const btn = item.querySelector("button");

      btn.addEventListener("click", () => {
        item.remove();
      });
    }
  }

  const end = performance.now();
  return end - start;
}

function testDelegation(containerId) {
  const container = document.getElementById(containerId);

  const start = performance.now();

  container.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      e.target.closest("[data-id]").remove();
    }
  });

  const end = performance.now();
  return end - start;
}

console.log(
  "Individual Listeners:",
  testIndividualListeners("todo", 1000),
  "ms"
);

console.log(
  "Event Delegation:",
  testDelegation("todo"),
  "ms"
);