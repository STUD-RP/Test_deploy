const MAX_DIGITS = 12;

const operations = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b,
};

export const initialState = {
  display: "0",
  stored: null,
  operator: null,
  replaceDisplay: true,
};

const calculate = ({ display, stored, operator }) => {
  const result = operations[operator](stored, Number(display));
  return Number.isFinite(result) ? String(Number(result.toPrecision(MAX_DIGITS))) : "Error";
};

const enterDigit = (state, digit) => {
  if (state.replaceDisplay) return { ...state, display: digit, replaceDisplay: false };
  if (state.display.length >= MAX_DIGITS) return state;
  return { ...state, display: state.display === "0" ? digit : state.display + digit };
};

const enterDecimal = (state) => {
  if (state.replaceDisplay) return { ...state, display: "0.", replaceDisplay: false };
  return state.display.includes(".") ? state : { ...state, display: `${state.display}.` };
};

const erase = (state) =>
  state.replaceDisplay ? state : { ...state, display: state.display.slice(0, -1) || "0" };

const equals = (state) =>
  state.operator ? { ...initialState, display: calculate(state) } : { ...state, replaceDisplay: true };

const chooseOperator = (state, operator) => {
  if (state.operator && state.replaceDisplay) return { ...state, operator };
  const result = equals(state);
  return result.display === "Error" ? result : { ...result, stored: Number(result.display), operator };
};

const actions = {
  ".": enterDecimal,
  "=": equals,
  Enter: equals,
  Backspace: erase,
  Escape: () => initialState,
};

export const press = (state, key) => {
  if (/^\d$/.test(key)) return enterDigit(state, key);
  if (state.display === "Error") return initialState;
  if (key in operations) return chooseOperator(state, key);
  return actions[key](state);
};

export const isKey = (key) => /^\d$/.test(key) || key in operations || key in actions;
