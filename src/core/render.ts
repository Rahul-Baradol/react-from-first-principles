import { updateDOM } from "./state-manager";

function renderLoop() {
  setInterval(() => {
    updateDOM();
  }, 1000)
}

export function render(rootElementId: string, initialHTML: string) {
  const rootElement = document.getElementById(rootElementId);

  if (!rootElement) {
    throw new Error(`No element found with id "${rootElementId}"`);
  }

  rootElement.innerHTML = initialHTML;
  renderLoop();
}