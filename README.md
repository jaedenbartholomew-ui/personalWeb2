# Jaeden's Personal Website

A small, soft-pink personal website about me: a home page, a hobbies page and an About Me page. It was first built with HTML5 and CSS3 and has now been enhanced with JavaScript to make it interactive.

**Live site:** https://github.com/jaedenbartholomew-ui/personalWeb2.git

## JavaScript Enhancements

All JavaScript lives in one external file, `js/script.js`, linked from every page with `<script src="js/script.js" defer></script>`. The script checks that each element exists before using it, so one file works safely on all three pages.

| # | Feature | Where | What it does |
|---|---------|-------|--------------|
| 1 | Time-based welcome message | Home | Reads the visitor's local hour and shows "Good morning", "Good afternoon" or "Good evening". |
| 2 | Dark / light mode toggle | All pages (nav bar) | Switches the theme by changing CSS variables on `<html data-theme>`. The choice is remembered with `localStorage`. |
| 3 | Live digital clock and date | Home | Shows the current time (updated every second with `setInterval`) and the full date. |
| 4 | Add / remove hobbies | Hobbies | A form reads the typed value, validates it (empty or duplicate), creates a new `<li>` and adds it to the list. Each hobby has a × button that removes it. |
| 5 | Hobby search / filter | Hobbies | As you type, hobbies that do not match are hidden and a message shows how many match. |

Also fixed in this update: the About Me photo now has a fallback if the file is missing, and the Hobbies and About Me pages are fully responsive.

## Technologies Used

HTML5, CSS3, JavaScript (vanilla, DOM and events) and GitHub (branches, Pull Requests, GitHub Pages).

## Project Structure

```
personal-website/
├── index.html        Home page
├── hobbies.html      Hobbies page
├── about.html        About Me page
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── image1.jpeg   My portrait (used on the About Me page)
```

## How to View or Run the Website

1. Download or clone the repository.
2. Open `index.html` in a web browser (double-click it). No build step is needed.
3. Use the navigation bar to visit the other pages. An internet connection is needed for the Google Fonts.

## Reflection

*(Replace this with your own words. This is a starting draft, about 190 words.)*

For this assignment I added five JavaScript features to my personal website: a time-based welcome message, a dark mode toggle, a live clock, a form that adds and removes hobbies, and a live search box for my hobbies list. I used one external file, `js/script.js`, and kept each feature in its own function with comments.

The biggest challenge was making the site work on every screen size. My old layout used absolute positioning, so content overlapped on phones. I rewrote it with CSS Grid and Flexbox. I also had to fix my project structure and a broken image path. Another challenge was making one script work on three pages, which I solved by checking that an element exists before using it.

I learned how the DOM lets JavaScript find, create, change and remove HTML elements, and how events such as `click`, `submit` and `input` let the page respond to the user. Event delegation on the hobby list taught me how one listener can handle many buttons.

Using a feature branch and a Pull Request felt safer than editing `main` directly, because I could test everything first and keep a clear history of my work.
