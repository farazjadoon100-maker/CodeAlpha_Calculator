# Calculator

Task 2 (Calculator) of the **CodeAlpha Frontend Development Internship**.

A calculator that works with both mouse and keyboard. The maths is done by a small parser written for this project, so `eval` is never used.

**Live demo:** https://farazjadoon100-maker.github.io/CodeAlpha_Calculator/

## Objectives

The task set by CodeAlpha:

- Build a functional calculator using HTML, CSS and JavaScript
- Support addition, subtraction, multiplication and division
- Create a clean interface with buttons and a display screen
- Implement input handling and screen clearing
- Display calculation results correctly
- Bonus: add keyboard support and extra styling

## Screenshots

| Typing a calculation | Result | Mobile |
| --- | --- | --- |
| ![Calculator with an expression](screenshots/calculator.png) | ![Calculator showing a result](screenshots/calculator-result.png) | ![Calculator on a phone](screenshots/calculator-mobile.png) |

## Features

- Addition, subtraction, multiplication and division
- Correct operator order, for example `2 + 3 × 4 = 14`
- Percent, decimal point, backspace and clear
- Negative numbers, for example `5 × -2`
- Clear messages for dividing by zero and invalid input
- Input rules that stop mistakes such as two operators in a row or two decimal points in one number
- Rounding that removes floating point noise, for example `0.1 + 0.2 = 0.3`
- Full keyboard support
- Responsive layout

## Technologies used

- HTML5
- CSS3 (Flexbox, Grid, media queries, transitions)
- JavaScript (ES6, no libraries or frameworks)
- [serve](https://www.npmjs.com/package/serve) as a local development server only

## Installation and setup

You need [Node.js](https://nodejs.org/) (version 18 or newer) and [Git](https://git-scm.com/).

1. Clone the repository and open it in Visual Studio Code:

   ```bash
   git clone https://github.com/farazjadoon100-maker/CodeAlpha_Calculator.git
   cd CodeAlpha_Calculator
   code .
   ```

2. Open the VS Code terminal (`` Ctrl + ` ``) and install the local web server:

   ```bash
   npm install
   ```

## How to run locally

```bash
npm start
```

Then open **http://localhost:3000** in your browser. Press `Ctrl + C` in the terminal to stop the server.

The project is plain HTML, CSS and JavaScript, so it also works without the server: just open `index.html` in a browser.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `0` to `9`, `.` | Enter numbers |
| `+` `-` `*` `/` `%` | Operators |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete the last character |
| `Esc`, `Delete` or `C` | Clear |

## Project structure

```
CodeAlpha_Calculator/
├── package.json    Local server script (npm start)
├── index.html      Display and buttons
├── style.css       Styling and responsive rules
├── script.js       Parser, input rules, button and keyboard handling
└── screenshots/    Images used in this README
```

## Author

Faraz Ahmed, BS Software Engineering student at NUML, Rawalpindi.
GitHub: [farazjadoon100-maker](https://github.com/farazjadoon100-maker)
