// CodeAlpha Task 2 - Calculator
// The maths is done by a small parser (no eval), so only numbers and + - * / % are ever run.

const OPERATORS = ['+', '-', '*', '/'];

// ---- Maths: turn a text expression such as "2+3*4" into a number ----
function evaluate(expression) {
  const tokens = expression.match(/\d+\.?\d*|\.\d+|[+\-*/%]/g) || [];
  if (tokens.join('') !== expression || tokens.length === 0) throw new Error('Invalid input');
  let pos = 0;

  // number, with optional minus in front and optional % behind
  function parseNumber() {
    let sign = 1;
    while (tokens[pos] === '-' || tokens[pos] === '+') {
      if (tokens[pos] === '-') sign = -sign;
      pos++;
    }
    const token = tokens[pos++];
    if (token === undefined || isNaN(token)) throw new Error('Invalid input');
    let value = parseFloat(token);
    while (tokens[pos] === '%') { value /= 100; pos++; }
    return sign * value;
  }

  // multiply and divide first
  function parseTerm() {
    let value = parseNumber();
    while (tokens[pos] === '*' || tokens[pos] === '/') {
      const op = tokens[pos++];
      const right = parseNumber();
      if (op === '/' && right === 0) throw new Error("Can't divide by 0");
      value = op === '*' ? value * right : value / right;
    }
    return value;
  }

  // then add and subtract
  let result = parseTerm();
  while (tokens[pos] === '+' || tokens[pos] === '-') {
    const op = tokens[pos++];
    const right = parseTerm();
    result = op === '+' ? result + right : result - right;
  }
  if (pos < tokens.length) throw new Error('Invalid input');
  if (!isFinite(result)) throw new Error('Number too large');

  // remove floating point noise such as 0.1 + 0.2 = 0.30000000000000004
  return parseFloat(result.toPrecision(12));
}

// ---- Input rules: decide what the expression becomes after a key press ----
function addInput(expr, value, justEvaluated) {
  const last = expr.slice(-1);

  if (/\d/.test(value)) {
    if (justEvaluated || expr === '0') return value;
    if (last === '%') return expr;
    return expr + value;
  }

  if (value === '.') {
    if (justEvaluated) return '0.';
    const currentNumber = expr.split(/[+\-*/]/).pop();
    if (currentNumber.includes('.') || last === '%') return expr;
    return expr + (/\d/.test(last) ? '.' : '0.');
  }

  if (value === '%') {
    return /[\d%]/.test(last) && last !== '%' ? expr + '%' : expr;
  }

  if (OPERATORS.includes(value)) {
    if (expr === '0' && value === '-') return '-';
    if (expr === '-') return expr;
    // allow a negative number after * or /, e.g. 5*-2
    if (value === '-' && (last === '*' || last === '/')) return expr + value;
    if (OPERATORS.includes(last) || last === '.') {
      const trimmed = expr.replace(/[+\-*/.]+$/, '');
      return (trimmed || '0') + value;
    }
    return expr + value;
  }
  return expr;
}

// Show * and / as the usual symbols
function pretty(expr) {
  return expr.replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−');
}

// ---- Screen and buttons (only runs in the browser) ----
if (typeof document !== 'undefined') {
  const currentEl = document.getElementById('current');
  const historyEl = document.getElementById('history');
  const keysEl = document.getElementById('keys');

  let expr = '0';
  let justEvaluated = false;

  function render(error) {
    currentEl.textContent = error || pretty(expr);
    currentEl.classList.toggle('error', Boolean(error));
    currentEl.classList.toggle('small', !error && expr.length > 11);
  }

  function clearAll() {
    expr = '0';
    justEvaluated = false;
    historyEl.textContent = '';
    render();
  }

  function backspace() {
    if (justEvaluated) return clearAll();
    expr = expr.length > 1 ? expr.slice(0, -1) : '0';
    render();
  }

  function calculate() {
    try {
      const result = evaluate(expr);
      historyEl.textContent = pretty(expr) + ' =';
      expr = String(result);
      justEvaluated = true;
      render();
    } catch (err) {
      historyEl.textContent = pretty(expr);
      expr = '0';
      justEvaluated = true;
      render(err.message);
    }
  }

  function press(value) {
    expr = addInput(expr, value, justEvaluated && !OPERATORS.includes(value) && value !== '%');
    justEvaluated = false;
    render();
  }

  keysEl.addEventListener('click', (event) => {
    const key = event.target.closest('.key');
    if (!key) return;
    const action = key.dataset.action;
    if (action === 'clear') clearAll();
    else if (action === 'back') backspace();
    else if (action === 'equals') calculate();
    else press(key.dataset.value);
    key.blur();
  });

  // Keyboard support
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const k = event.key;
    let selector = null;

    if (/^\d$/.test(k) || k === '.' || k === '%' || OPERATORS.includes(k)) {
      press(k);
      selector = `[data-value="${k}"]`;
    } else if (k === 'Enter' || k === '=') {
      calculate();
      selector = '[data-action="equals"]';
    } else if (k === 'Backspace') {
      backspace();
      selector = '[data-action="back"]';
    } else if (k === 'Escape' || k === 'Delete' || k.toLowerCase() === 'c') {
      clearAll();
      selector = '[data-action="clear"]';
    } else {
      return;
    }
    event.preventDefault();

    const button = keysEl.querySelector(selector);
    if (button) {
      button.classList.add('pressed');
      setTimeout(() => button.classList.remove('pressed'), 120);
    }
  });

  render();
}

// Lets the maths be tested outside the browser
if (typeof module !== 'undefined') module.exports = { evaluate, addInput };
