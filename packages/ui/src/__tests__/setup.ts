import "@testing-library/jest-dom";

// jsdom has no pointer capture; Radix Toast calls it on click.
Element.prototype.hasPointerCapture = () => false;

// Nor does it lay anything out; Radix Switch and Checkbox measure themselves inside a form.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
