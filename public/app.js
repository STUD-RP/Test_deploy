import { initialState, isKey, press } from "./calculator.js";

const display = document.querySelector(".display");
let state = initialState;

const handleKey = (key) => {
  state = press(state, key);
  display.textContent = state.display;
};

document.querySelector(".keys").addEventListener("click", ({ target }) => {
  const button = target.closest("button");
  if (button) handleKey(button.dataset.key);
});

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || !isKey(event.key)) return;
  event.preventDefault();
  handleKey(event.key);
});
