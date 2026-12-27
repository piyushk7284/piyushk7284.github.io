"use strict";

const box = document.querySelector(".black-box");
const toggle = document.querySelector(".box-toggle");
const caption = document.querySelector("#box-caption");

if (box && toggle && caption) {
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-pressed") !== "true";
    toggle.setAttribute("aria-pressed", String(isOpen));
    box.dataset.open = String(isOpen);
    toggle.querySelector(".toggle-icon").textContent = isOpen ? "−" : "+";
    toggle.querySelector(".toggle-label").textContent = isOpen ? "Close the box" : "Open the box";
    caption.textContent = isOpen
      ? "Assumptions. Mechanisms. Evidence. A place to begin."
      : "A useful answer is only the beginning.";
  });
}

document.querySelector("#year").textContent = String(new Date().getFullYear());
