/* ==========================================================
   Jaeden personal website - JavaScript enhancements
   Features:
     1. Time-based welcome message      (home page)
     2. Dark / light mode toggle        (all pages)
     3. Live digital clock + date       (home page)
     4. Add / remove hobbies form       (hobbies page)
     5. Live hobby search / filter      (hobbies page)
   Every feature first checks that its elements exist, so one
   script can safely be shared by all pages.
   ========================================================== */

"use strict";

/* ---------- Small helpers ---------- */

// Shorthand for document.getElementById
function byId(id) {
  return document.getElementById(id);
}

// Put a leading zero on single-digit numbers (7 -> "07")
function padZero(number) {
  return String(number).padStart(2, "0");
}

/* ---------- Footer year (existing behaviour, moved out of the HTML) ---------- */
function setFooterYear() {
  const yearSpan = byId("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

/* ==========================================================
   FEATURE 1: Welcome message based on the visitor's local time
   ========================================================== */
function showWelcomeMessage() {
  const greeting = byId("greeting");
  if (!greeting) return;

  const hour = new Date().getHours();
  let message;

  if (hour < 12) {
    message = "Good morning ☀ welcome to my page!";
  } else if (hour < 18) {
    message = "Good afternoon ✿ welcome to my page!";
  } else {
    message = "Good evening ✦ welcome to my page!";
  }

  greeting.textContent = message;
}

/* ==========================================================
   FEATURE 2: Dark mode / light mode toggle
   The theme is stored on <html data-theme="..."> and the CSS
   variables in style.css change colours. The choice is saved
   in localStorage so it is remembered on every page.
   ========================================================== */
function applyTheme(theme) {
  const button = byId("theme-toggle");
  document.documentElement.setAttribute("data-theme", theme);

  if (button) {
    // Button shows the theme you will switch TO
    button.textContent = theme === "dark" ? "☀ Light" : "🌙 Dark";
    button.setAttribute("aria-pressed", String(theme === "dark"));
  }
}

function getSavedTheme() {
  try {
    return localStorage.getItem("theme") || "light";
  } catch (error) {
    return "light"; // storage blocked (e.g. private mode)
  }
}

function setupThemeToggle() {
  const button = byId("theme-toggle");
  if (!button) return;

  applyTheme(getSavedTheme());

  button.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch (error) {
      /* ignore: theme still changes for this page view */
    }
  });
}

/* ==========================================================
   FEATURE 3: Live digital clock and current date
   ========================================================== */
function updateClock() {
  const timeElement = byId("clock-time");
  const dateElement = byId("clock-date");
  if (!timeElement || !dateElement) return;

  const now = new Date();

  timeElement.textContent =
    padZero(now.getHours()) + ":" + padZero(now.getMinutes()) + ":" + padZero(now.getSeconds());

  dateElement.textContent = now.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function startClock() {
  if (!byId("clock-time")) return;
  updateClock();                    // show immediately
  setInterval(updateClock, 1000);   // then refresh every second
}

/* ==========================================================
   FEATURE 4: Add and remove hobbies (form values + DOM)
   ========================================================== */

// Create a <li> with a remove button and return it
function createHobbyItem(name) {
  const item = document.createElement("li");
  item.textContent = name;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-btn";
  removeButton.textContent = "×";
  removeButton.setAttribute("aria-label", "Remove " + name);
  item.appendChild(removeButton);

  return item;
}

// Give the four hobbies already written in the HTML a remove button too
function addRemoveButtonsToExistingHobbies() {
  const list = byId("hobby-list");
  list.querySelectorAll("li").forEach(function (item) {
    if (item.querySelector(".remove-btn")) return;
    const name = item.textContent.trim();
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-btn";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", "Remove " + name);
    item.appendChild(removeButton);
  });
}

// Text of a hobby item without the "×" button
function getHobbyName(item) {
  return item.firstChild.textContent.trim();
}

function setupHobbyForm() {
  const form = byId("hobby-form");
  const input = byId("hobby-input");
  const list = byId("hobby-list");
  const errorMessage = byId("form-error");
  if (!form || !input || !list) return;

  addRemoveButtonsToExistingHobbies();

  // Add a hobby when the form is submitted (click "Add" or press Enter)
  form.addEventListener("submit", function (event) {
    event.preventDefault();                  // stop the page reloading
    const name = input.value.trim();         // get the form value

    // Validation
    if (name === "") {
      errorMessage.textContent = "Please type a hobby first.";
      return;
    }
    const alreadyExists = Array.from(list.querySelectorAll("li")).some(function (item) {
      return getHobbyName(item).toLowerCase() === name.toLowerCase();
    });
    if (alreadyExists) {
      errorMessage.textContent = "That hobby is already on the list.";
      return;
    }

    list.appendChild(createHobbyItem(name)); // create + insert new element
    errorMessage.textContent = "";
    input.value = "";
    input.focus();
    filterHobbies();                         // keep search results up to date
  });

  // One listener on the list handles every remove button (event delegation)
  list.addEventListener("click", function (event) {
    if (event.target.classList.contains("remove-btn")) {
      event.target.closest("li").remove();   // remove element from the DOM
      filterHobbies();
    }
  });
}

/* ==========================================================
   FEATURE 5: Search / filter hobbies as the user types
   ========================================================== */
function filterHobbies() {
  const searchBox = byId("hobby-search");
  const list = byId("hobby-list");
  const message = byId("hobby-message");
  if (!searchBox || !list) return;

  const keyword = searchBox.value.trim().toLowerCase();
  const items = list.querySelectorAll("li");
  let visibleCount = 0;

  items.forEach(function (item) {
    const matches = getHobbyName(item).toLowerCase().includes(keyword);
    item.hidden = !matches;                  // hide non-matching items
    if (matches) visibleCount++;
  });

  if (items.length === 0) {
    message.textContent = "No hobbies left - add one below!";
  } else if (visibleCount === 0) {
    message.textContent = 'No hobbies match "' + searchBox.value.trim() + '".';
  } else if (keyword !== "") {
    message.textContent = "Showing " + visibleCount + " of " + items.length + " hobbies.";
  } else {
    message.textContent = "";
  }
}

function setupHobbySearch() {
  const searchBox = byId("hobby-search");
  if (!searchBox) return;
  searchBox.addEventListener("input", filterHobbies); // fires on every keystroke
}

/* ==========================================================
   Extra: if the About Me portrait fails to load, show a
   friendly placeholder instead of a broken-image icon.
   ========================================================== */
function setupPhotoFallback() {
  const photo = document.querySelector(".about-photo");
  if (!photo) return;

  function showPlaceholder() {
    const placeholder = document.createElement("span");
    placeholder.className = "photo-fallback";
    placeholder.textContent = "J";
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", "Portrait placeholder");
    photo.replaceWith(placeholder);
  }

  photo.addEventListener("error", showPlaceholder);
  // The error may already have happened before this script ran
  if (photo.complete && photo.naturalWidth === 0) {
    showPlaceholder();
  }
}

/* ---------- Start everything once the page is ready ---------- */
// (the script is loaded with "defer", so the DOM already exists here)
setFooterYear();
showWelcomeMessage();
setupThemeToggle();
startClock();
setupHobbyForm();
setupHobbySearch();
setupPhotoFallback();
