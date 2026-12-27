"use strict";

const story = document.querySelector(".math-story");
const controls = document.querySelector(".story-controls");
const caption = document.querySelector("#story-caption");
const description = document.querySelector("#story-description");

if (story && controls && caption && description) {
  const stages = {
    observe: ["What does it take to act in the real world?", "A camera locates an object on a table beside a robotic arm."],
    understand: ["Mathematics connects what we see with how we move.", "The relationship between joint angles and gripper position connects a robotic arm to a planned path toward the object."],
    build: ["Perception, planning, and control come together.", "A two-link robotic arm follows a planned path, bringing its gripper toward the object on the table."]
  };
  const links = story.querySelector(".arm-links");
  const elbow = story.querySelector(".arm-elbow");
  const tool = story.querySelector(".arm-tool");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let motionFrame;

  function poseArm(x, y) {
    const dx = x - 108;
    const dy = y - 244;
    const length = 126;
    const bend = Math.acos(Math.max(-1, Math.min(1, (dx * dx + dy * dy - 2 * length * length) / (2 * length * length))));
    const angle = Math.atan2(dy, dx) - bend / 2;
    const ex = 108 + length * Math.cos(angle);
    const ey = 244 + length * Math.sin(angle);
    links.setAttribute("d", `M108 244L${ex} ${ey}L${x} ${y}`);
    elbow.setAttribute("cx", ex);
    elbow.setAttribute("cy", ey);
    tool.setAttribute("transform", `translate(${x} ${y})`);
  }

  function reachForObject() {
    if (reducedMotion.matches) {
      poseArm(330, 197);
      story.dataset.reached = "true";
      return;
    }
    poseArm(250, 130);
    let start;
    function frame(now) {
      start ??= now;
      const progress = Math.min((now - start) / 2200, 1);
      const t = (1 - Math.cos(Math.PI * progress)) / 2;
      const u = 1 - t;
      // Follow the illustrated cubic path; joint positions use planar inverse kinematics.
      poseArm(u ** 3 * 250 + 3 * u * u * t * 294 + 3 * u * t * t * 332 + t ** 3 * 330,
        u ** 3 * 130 + 3 * u * u * t * 110 + 3 * u * t * t * 154 + t ** 3 * 197);
      if (progress < 1) motionFrame = requestAnimationFrame(frame);
      else story.dataset.reached = "true";
    }
    motionFrame = requestAnimationFrame(frame);
  }

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches && story.dataset.stage === "build") {
      cancelAnimationFrame(motionFrame);
      poseArm(330, 197);
      story.dataset.reached = "true";
    }
  });
  controls.hidden = false;
  controls.addEventListener("click", (event) => {
    const button = event.target.closest(".stage-button");
    if (!button || !stages[button.dataset.stage]) return;
    const stage = button.dataset.stage;
    cancelAnimationFrame(motionFrame);
    story.dataset.reached = "false";
    story.dataset.stage = stage;
    controls.querySelectorAll("button").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    story.querySelectorAll(".story-stage").forEach((item) => {
      item.setAttribute("aria-hidden", String(!item.classList.contains(`stage-${stage}`)));
    });
    [caption.textContent, description.textContent] = stages[stage];
    if (stage === "build") reachForObject();
  });
}

document.querySelector("#year").textContent = String(new Date().getFullYear());
