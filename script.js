"use strict";

const story = document.querySelector(".math-story");
const controls = document.querySelector(".story-controls");
const caption = document.querySelector("#story-caption");
const description = document.querySelector("#story-description");

if (story && controls && caption && description) {
  const stages = {
    observe: ["Every question is a place to begin.", "A tangled pattern invites a closer look."],
    understand: ["Mathematics helps the structure come into focus.", "A regular wave and the relationship x of t equals A cosine omega t reveal a simple structure."],
    build: ["The same relationship becomes a system in motion.", "A mass attached to a spring oscillates. Its frequency depends on the spring stiffness and the mass."]
  };
  controls.hidden = false;
  controls.addEventListener("click", (event) => {
    const button = event.target.closest(".stage-button");
    if (!button || !stages[button.dataset.stage]) return;
    const stage = button.dataset.stage;
    story.dataset.stage = stage;
    controls.querySelectorAll("button").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    story.querySelectorAll(".story-stage").forEach((item) => {
      item.setAttribute("aria-hidden", String(!item.classList.contains(`stage-${stage}`)));
    });
    [caption.textContent, description.textContent] = stages[stage];
  });
}

document.querySelector("#year").textContent = String(new Date().getFullYear());
