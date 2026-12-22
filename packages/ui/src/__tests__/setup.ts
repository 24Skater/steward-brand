import "@testing-library/jest-dom";

// jsdom has no pointer capture; Radix Toast calls it on click.
Element.prototype.hasPointerCapture = () => false;
