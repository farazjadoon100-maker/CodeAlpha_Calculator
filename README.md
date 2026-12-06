# Calculator

Task 2 (Calculator) of the **CodeAlpha Frontend Development Internship**.

A calculator that works with both mouse and keyboard. The maths is done by a small parser written for this project, so `eval` is never used.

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

## Installation and setup

There is nothing to install and no build step.

1. Clone the repository:

   ```bash
   git clone https://github.com/farazjadoon100-maker/CodeAlpha_Calculator.git
   ```

2. Open the folder:

   ```bash
   cd CodeAlpha_Calculator
   ```

## How to run

Open `index.html` in any modern browser (double-click it, or right-click and choose "Open with").

If you use VS Code, you can also right-click `index.html` and choose "Open with Live Server".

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
├── index.html      Display and buttons
├── style.css       Styling and responsive rules
├── script.js       Parser, input rules, button and keyboard handling
└── screenshots/    Images used in this README
```

## Author

Faraz Ahmed, BS Software Engineering student at NUML, Rawalpindi.
GitHub: [farazjadoon100-maker](https://github.com/farazjadoon100-maker)
