'use strict';

// Shortcut for querySelector
const $ = (sel) => document.querySelector(sel);

// ====================
// Part 1: Basics
// ====================
document.addEventListener('DOMContentLoaded', () => {
  const form = $('#basicForm');
  const greeting = $('#greeting');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#nameInput').value.trim();
    const age = Number($('#ageInput').value);

    let message;
    if (!name || isNaN(age)) {
      message = "Please enter a valid name and age.";
    } else if (age < 18) {
      message = `Hello, ${name}! You are a minor.`;
    } else {
      message = `Hello, ${name}! You are an adult.`;
    }

    greeting.textContent = message;
    console.log('[Part 1]', message);
  });
});

// ====================
// Part 2: Functions
// ====================

// Function to calculate total
function calculateTotal(prices, taxRate) {
  let subtotal = 0;
  for (const p of prices) subtotal += p;
  return (subtotal * (1 + taxRate)).toFixed(2);
}

// Function to format names
function formatTitleCase(str) {
  return str
    .trim()
    .split(" ")
    .map(w => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

// Wire up buttons
document.addEventListener('DOMContentLoaded', () => {
  $('#btnCalc').addEventListener('click', () => {
    const prices = $('#pricesInput').value.split(',')
      .map(n => Number(n.trim()))
      .filter(n => !isNaN(n));
    const taxRate = Number($('#taxInput').value) || 0;
    const total = calculateTotal(prices, taxRate);
    $('#totalDisplay').textContent = `Total: ${total}`;
  });

  $('#btnFormat').addEventListener('click', () => {
    const raw = $('#rawNameInput').value;
    $('#formatDisplay').textContent = formatTitleCase(raw);
  });
});

// ====================
// Part 3: Loops
// ====================
const tasks = ["Water the plants", "Feed the chickens", "Study JavaScript"];

document.addEventListener('DOMContentLoaded', () => {
  $('#btnGenerate').addEventListener('click', () => {
    const list = $('#taskList');
    list.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
      const li = document.createElement('li');
      li.textContent = `${i + 1}. ${tasks[i]}`;
      list.appendChild(li);
    }
  });

  $('#btnCountdown').addEventListener('click', () => {
    let n = Number($('#countdownStart').value);
    if (isNaN(n) || n < 0) n = 5;
    let output = "Countdown: ";
    while (n >= 0) {
      output += n + (n > 0 ? " → " : "");
      n--;
    }
    $('#countdownDisplay').textContent = output;
  });
});

// ====================
// Part 4: DOM
// ====================
document.addEventListener('DOMContentLoaded', () => {
  $('#btnDarkMode').addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });

  $('#btnAddNote').addEventListener('click', () => {
    const note = document.createElement('p');
    note.textContent = "New note added at " + new Date().toLocaleTimeString();
    $('#part4').appendChild(note);
  });
});
