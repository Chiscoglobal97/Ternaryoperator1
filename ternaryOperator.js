// 1. Light Mode vs. Dark Mode

/* --- Original if-else statement ---
let isDarkMode = true;
let theme;

if (isDarkMode) {
  theme = "dark";
} else {
  theme = "light";
}
----------------------------------- */

// Ternary operator equivalent:
let isDarkMode = true;
let theme = isDarkMode ? "dark" : "light";

console.log(theme)



// 2. Checking Exam Scores

/* --- Original if-else statement ---
let score = 75;
let result;

if (score >= 50) {
  result = "Pass";
} else {
  result = "Fail";
}
----------------------------------- */

// Ternary operator equivalent:
let score = 75;
let result = score >= 50 ? "Pass" : "Fail";

console.log(result)

// 3. Movie Ticket Pricing

/* --- Original if-else statement ---
let age = 15;
let ticketPrice;

if (age >= 18) {
  ticketPrice = 15;
} else {
  ticketPrice = 10;
}
----------------------------------- */

// Ternary operator equivalent:
let age = 15;
let ticketPrice = age >= 18 ? 15 : 10;

console.log(ticketPrice)

// 4. Tracking Website Login Status

/* --- Original if-else statement ---
let isLoggedIn = false;
let message;

if (isLoggedIn) {
  message = "Welcome back!";
} else {
  message = "Please log in.";
}
----------------------------------- */

// Ternary operator equivalent:
let isLoggedIn = false;
let message = isLoggedIn ? "Welcome back!" : "Please log in.";

console.log(message)

// 5. Checking if a Number is Even or Odd

/* --- Original if-else statement ---
let number = 8;
let type;

if (number % 2 === 0) {
  type = "Even";
} else {
  type = "Odd";
}
----------------------------------- */

// Ternary operator equivalent:
let number = 8;
let type = number % 2 === 0 ? "Even" : "Odd";

console.log(type)

// 6. E-Commerce Free Shipping Verification

/* --- Original if-else statement ---
let totalCartAmount = 45;
let shippingFee;

if (totalCartAmount >= 50) {
  shippingFee = 0;
} else {
  shippingFee = 5;
}
----------------------------------- */

// Ternary operator equivalent:
let totalCartAmount = 45;
let shippingFee = totalCartAmount >= 50 ? 0 : 5;

console.log(shippingFee)

// 7. Game Over Controller

/* --- Original if-else statement ---
let lives = 0;
let status;

if (lives > 0) {
  status = "Keep Playing";
} else {
  status = "Game Over";
}
----------------------------------- */

// Ternary operator equivalent:
let lives = 0;
let status = lives > 0 ? "Keep Playing" : "Game Over";

console.log(status)

// 8. Checking if a User Profile is Completed

/* --- Original if-else statement ---
let hasUploadedAvatar = true;
let profileStatus;

if (hasUploadedAvatar) {
  profileStatus = "Complete";
} else {
  profileStatus = "Incomplete";
}
----------------------------------- */

// Ternary operator equivalent:
let hasUploadedAvatar = true;
let profileStatus = hasUploadedAvatar ? "Complete" : "Incomplete";

console.log(profileStatus)

// 9. Store Opening Hours

/* --- Original if-else statement ---
let currentHour = 20; // 8 PM
let storeStatus;

if (currentHour < 18) {
  storeStatus = "Open";
} else {
  storeStatus = "Closed";
}
----------------------------------- */

// Ternary operator equivalent:
let currentHour = 20; // 8 PM
let storeStatus = currentHour < 18 ? "Open" : "Closed";

console.log(storeStatus)

// 10. Simple Speed Limit Checker

/* --- Original if-else statement ---
let speed = 75;
let alertMessage;

if (speed > 70) {
  alertMessage = "Slow Down!";
} else {
  alertMessage = "Safe Speed";
}
----------------------------------- */

// Ternary operator equivalent:
let speed = 75;
let alertMessage = speed > 70 ? "Slow Down!" : "Safe Speed";

console.log(alertMessage)