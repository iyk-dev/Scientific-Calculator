# Scientific Calculator

**[🔴 View Live Demo Here](https://scientific-calculator-gdg7.onrender.com)**

A modern, mobile-responsive scientific calculator built entirely from scratch. Beyond basic arithmetic, it handles advanced operations like trigonometry, exponents, and logarithms without relying on external mathematical libraries.

## Features
* **Custom Math Parser:** Utilizes Regular Expressions (Regex) to dynamically capture user string input (e.g., `sin 5`) and safely convert it into executable JavaScript `Math` functions.
* **Precision Handling:** Includes custom logic to resolve native JavaScript floating-point precision errors (like `0.1 + 0.2 = 0.30000000000000004`).
* **Responsive UI:** Designed with CSS Grid to seamlessly shift from a wide desktop layout to a compact vertical mobile view.
* **Backspace & AC Logic:** Full string manipulation allowing users to delete single characters or clear the entire board.

## Tech Stack
* **HTML5**
* **CSS3** (Grid & Flexbox)
* **Vanilla JavaScript** (Regex, DOM Manipulation)

## Key Learnings
This project drastically improved my understanding of **Regular Expressions (Regex)**. Learning how to search a string for specific words like `log` or `cos`, capture the number next to it, and wrap it in a `Math.log10()` function behind the scenes was a major breakthrough in my JavaScript problem-solving skills.